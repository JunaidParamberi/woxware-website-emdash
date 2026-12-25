import type { APIRoute } from 'astro';
import { saveEnquiry, settings } from '#store';
import type { Enquiry } from '../../lib/enquiry';

export const prerender = false;

const LIMITS = { name: 120, email: 200, company: 160, size: 40, job: 3000 };

export const POST: APIRoute = async ({ request, redirect }) => {
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  const fail = (error: string, status: number) =>
    wantsJson ? Response.json({ ok: false, error }, { status }) : new Response(error, { status });
  const done = () => (wantsJson ? Response.json({ ok: true }) : redirect('/thank-you', 303));

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('That did not send. Please try again.', 400);
  }

  // People never see this field, so only a bot fills it in.
  if (form.get('website')) return done();

  const field = (key: keyof typeof LIMITS) => {
    const value = form.get(key);
    return typeof value === 'string' ? value.trim().slice(0, LIMITS[key]) : '';
  };
  const enquiry = { name: field('name'), email: field('email'), company: field('company'), size: field('size'), job: field('job') };

  if (!enquiry.name) return fail('Please add your name.', 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) return fail('Please check your email address.', 400);
  if (!enquiry.job) return fail('Please tell us which job to look at first.', 400);

  try {
    await saveEnquiry(enquiry);
  } catch (err) {
    console.error('Enquiry was not saved', err);
    return fail('We could not save that. Please try again in a few minutes.', 500);
  }

  await notify(enquiry);
  return done();
};

// Emails the team when the three settings are present. The enquiry is already
// saved by now, so a failed email is logged and never shown to the visitor.
async function notify(e: Enquiry) {
  const env = settings();
  if (!env.RESEND_API_KEY || !env.NOTIFY_FROM || !env.NOTIFY_TO) return;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.NOTIFY_FROM,
        to: [env.NOTIFY_TO],
        reply_to: e.email,
        subject: `Website enquiry from ${e.name.replace(/[\r\n]+/g, ' ')}`,
        text: `Name: ${e.name}\nEmail: ${e.email}\nCompany: ${e.company || '-'}\nTeam size: ${e.size || '-'}\n\n${e.job}`,
      }),
    });
    if (!res.ok) console.error('Enquiry email failed', res.status);
  } catch (err) {
    console.error('Enquiry email failed', err);
  }
}
