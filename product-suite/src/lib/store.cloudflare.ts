import { env } from 'cloudflare:workers';
import type { Enquiry, Settings } from './enquiry';

// Cloudflare: one row per enquiry in the D1 database.
export async function saveEnquiry(e: Enquiry) {
  await env.DB.prepare('insert into enquiries (name, email, company, team_size, job) values (?, ?, ?, ?, ?)')
    .bind(e.name, e.email, e.company, e.size, e.job)
    .run();
}

export const settings = (): Settings => env;
