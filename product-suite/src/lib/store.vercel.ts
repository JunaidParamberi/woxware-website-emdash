import { put } from '@vercel/blob';
import type { Enquiry, Settings } from './enquiry';

// Vercel: one private JSON file per enquiry in the connected Blob store.
export async function saveEnquiry(e: Enquiry) {
  const createdAt = new Date().toISOString();
  await put(`enquiries/${createdAt}.json`, JSON.stringify({ createdAt, ...e }, null, 2), {
    access: 'private',
    addRandomSuffix: true,
    contentType: 'application/json',
  });
}

export const settings = (): Settings => process.env as Settings;
