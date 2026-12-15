'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { attachmentLimit } from '@/lib/contact';

function attachmentKey(file: File) {
  return JSON.stringify([file.name, file.size, file.lastModified, file.type]);
}

export function ContactAttachment() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [attachments, setAttachments] = useState<File[]>([]);

  function updateAttachments(input: HTMLInputElement, files: File[]) {
    const selection = new DataTransfer();
    for (const file of files) selection.items.add(file);
    input.files = selection.files;
    setAttachments(files);
  }

  function addAttachments(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = new Map(attachments.map((file) => [attachmentKey(file), file]));
    for (const file of input.files ?? []) files.set(attachmentKey(file), file);
    updateAttachments(input, Array.from(files.values()));
  }

  function removeAttachment(file: File) {
    const input = fileInput.current;
    if (!input) return;

    updateAttachments(input, attachments.filter((attachment) => attachment !== file));
    input.focus();
  }

  return (
    <div className="min-w-0 sm:col-span-2">
      <label className="block">
        <span className="mb-2 block text-sm font-semibold">
          Attach files (optional) <span className="font-normal text-slate-600 dark:text-slate-400">{attachmentLimit}</span>
        </span>
        <input
          ref={fileInput}
          type="file"
          name="attachment"
          multiple
          className="cursor-pointer file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-brand-500 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-slate-950 hover:file:bg-brand-400"
          onChange={addAttachments}
        />
      </label>
      {attachments.length > 0 ? (
        <ul aria-label="Selected attachments" className="mt-2 space-y-2">
          {attachments.map((file) => (
            <li key={attachmentKey(file)} className="flex items-baseline justify-between gap-3 text-sm">
              <span className="min-w-0 break-all">{file.name}</span>
              <button
                type="button"
                aria-label={`Remove ${file.name}`}
                className="shrink-0 font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-800 dark:text-brand-500 dark:hover:text-brand-400"
                onClick={() => removeAttachment(file)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
