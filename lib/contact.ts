import { servicePages } from '@/lib/site-data';

export const contactServices = [...servicePages.map((service) => service.title), 'Other'];
export const maxAttachmentBytes = 4 * 1024 * 1024;
export const attachmentLimit = 'Up to 10 files, 4 MB total.';

export function readContactRequest(data: FormData) {
  function field(key: string) {
    const value = data.get(key);
    return typeof value === 'string' ? value.trim() : '';
  }

  const name = field('name');
  const phone = field('phone');
  const email = field('email');
  const service = field('service');
  const message = field('message');

  if (!name || !phone || !email || !service || !message) {
    return { error: 'Please fill in all fields except attachments.' };
  }
  if (name.length > 150 || /[\r\n]/.test(name) || message.length > 10000) {
    return { error: 'Please check the length of your name and project description.' };
  }
  if (phone.length > 50 || !/\d/.test(phone) || /[\r\n]/.test(phone)) {
    return { error: 'Please enter a phone number.' };
  }
  if (email.length > 254 || !/^[a-zA-Z0-9.!#$%&'*+/=?^_~{|}\x60-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!contactServices.includes(service)) {
    return { error: 'Please select a service.' };
  }

  const files = data.getAll('attachment').filter((file): file is File => typeof file !== 'string' && !!file.name);
  if (files.length > 10 || files.reduce((total, file) => total + file.size, 0) > maxAttachmentBytes) {
    return { error: attachmentLimit };
  }

  return { name, phone, email, service, message, files };
}
