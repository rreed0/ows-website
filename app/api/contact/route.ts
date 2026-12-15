import { createTransport } from 'nodemailer';
import { attachmentLimit, maxAttachmentBytes, readContactRequest } from '@/lib/contact';
import { business } from '@/lib/site-data';

const recipient = 'email2ows@gmail.com';
const deliveryError = `We couldn’t send your request. Please try again or call ${business.phoneDisplay}.`;
// Allow room for the text fields and multipart headers in addition to the files.
const maxRequestBytes = maxAttachmentBytes + 128 * 1024;

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('multipart/form-data')) {
    return Response.json({ error: 'Please submit the contact form.' }, { status: 415 });
  }

  // Bound the upload even when a proxy forwards it without a Content-Length.
  let bytes = 0;
  const body = request.body?.pipeThrough(new TransformStream({
    transform(chunk, controller) {
      bytes += chunk.byteLength;
      if (bytes <= maxRequestBytes) controller.enqueue(chunk);
    },
  }));
  const data = await new Response(body, { headers: request.headers }).formData().catch(() => null);
  if (bytes > maxRequestBytes) return Response.json({ error: attachmentLimit }, { status: 413 });
  if (!data) return Response.json({ error: 'Unable to read your request. Please try again.' }, { status: 400 });

  const contact = readContactRequest(data);
  if ('error' in contact) {
    return Response.json({ error: contact.error }, { status: 400 });
  }

  const user = process.env.SMTP_USER || recipient;
  const pass = process.env.SMTP_PASSWORD;
  if (!pass) {
    console.error('Contact form email requires SMTP_PASSWORD.');
    return Response.json({ error: deliveryError }, { status: 503 });
  }

  const transport = createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 30000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });

  try {
    await transport.sendMail({
      from: { name: 'Oregon Water Services', address: user },
      to: recipient,
      replyTo: contact.email,
      subject: `Estimate request: ${contact.service}`,
      text: [
        `Name: ${contact.name}`,
        `Phone: ${contact.phone}`,
        `Email: ${contact.email}`,
        `Service: ${contact.service}`,
        '',
        contact.message,
      ].join('\n'),
      attachments: await Promise.all(contact.files.map(async (file) => ({
        filename: file.name.replace(/[\r\n/\\]/g, '_'),
        content: Buffer.from(await file.arrayBuffer()),
      }))),
    });
    return Response.json({ sent: true });
  } catch (error) {
    console.error('Contact email failed:', (error as NodeJS.ErrnoException).code);
    return Response.json({ error: deliveryError }, { status: 502 });
  }
}
