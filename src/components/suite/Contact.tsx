/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import Words from './Words';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const submit = async (e: SubmitEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget as HTMLFormElement;
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { accept: 'application/json' }, body: new FormData(form) });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (!data.ok) throw new Error(data.error);
      form.reset();
      setStatus('sent');
    } catch (err) {
      setMessage((err instanceof Error && err.message) || '');
      setStatus('error');
    }
  };

  return (
<section id="contact" style="background: #ADF15B; color: #151823">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr)); gap: 48px 72px; align-items: center">
<div data-reveal><h2 data-words><Words t="Tell us what eats your team's week" /></h2><p style="margin-top: 18px; font-size: 18px; max-width: 480px">We'll show you how that one job would run on Woxware, using your own steps.</p><img src="/images/wox.svg" alt="" class="wox" style="margin-top: 36px; width: 170px; height: auto; background: #151823; padding: 28px; border-radius: 14px; box-sizing: border-box" /></div>
<form data-reveal method="post" action="/api/enquiry" onSubmit={submit} style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 210px), 1fr)); gap: 18px; font-size: 15px"><div><label for="f1" style="display: block; font-weight: 700; margin-bottom: 6px">Name</label><input class="fld" id="f1" name="name" required maxLength={120} type="text" autocomplete="name" /></div><div><label for="f2" style="display: block; font-weight: 700; margin-bottom: 6px">Work email</label><input class="fld" id="f2" name="email" required maxLength={200} type="email" autocomplete="email" /></div><div><label for="f3" style="display: block; font-weight: 700; margin-bottom: 6px">Company</label><input class="fld" id="f3" name="company" maxLength={160} type="text" autocomplete="organization" /></div><div><label for="f4" style="display: block; font-weight: 700; margin-bottom: 6px">Team size</label><select class="fld" id="f4" name="size" ><option>1 to 20</option><option>21 to 100</option><option>101 to 500</option><option>More than 500</option></select></div>
<div style="grid-column: 1 / -1"><label for="f5" style="display: block; font-weight: 700; margin-bottom: 6px">Which job should we look at first?</label><textarea class="fld" id="f5" name="job" required maxLength={3000} rows={4} placeholder="For example: we retype every timesheet into invoices" style="display: block; resize: vertical"></textarea></div>
<div style="grid-column: 1 / -1"><button type="submit" class="btn" style="background: #151823; border-color: #151823; color: #fff" disabled={status === 'sending'}>{status === 'sending' ? 'Sending' : 'Book a demo'}</button>
<p role="status" style={status === 'sent' || status === 'error' ? 'margin-top: 14px; font-weight: 600' : ''}>{status === 'sent' && 'Thank you. We have your message and will get back to you.'}{status === 'error' && (message || 'That did not send. Please check your connection and try again.')}</p></div><div aria-hidden="true" style="position: absolute; left: -9999px"><label for="f6">Leave this empty</label><input id="f6" name="website" type="text" tabIndex={-1} autocomplete="off" /></div></form>
</div>
</div>
</section>
  );
}
