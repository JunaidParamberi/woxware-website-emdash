/** @jsxImportSource preact */
import Words from './Words';
export default function Limits() {
  return (
<section id="limits">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr)); gap: 48px 64px; align-items: start">
<div data-reveal><h2 data-words><Words t="You decide what it can do alone" /></h2><p style="margin-top: 18px; font-size: 17px; color: var(--mute)">Small, safe steps run by themselves. Anything with money, people or a promise to a client stops for the right person. If you block an action, the agent can't use it at all.</p>
<h3 style="margin-top: 36px; font-size: 20px; letter-spacing: -.03em">And if nobody answers?</h3>
<ol style="list-style: none; margin: 14px 0 0; padding: 0"><li style="padding: 12px 0; border-top: 1px solid var(--line)"><strong>First,</strong> the approver gets a reminder.</li><li style="padding: 12px 0; border-top: 1px solid var(--line)"><strong>Then</strong> it moves to the backup person you chose.</li><li style="padding: 12px 0; border-top: 1px solid var(--line)"><strong>Still nothing?</strong> It stops. Nothing goes out by default.</li></ol></div>
<div class="win" data-reveal style="background: var(--card); border: 1px solid var(--line); border-radius: 14px; overflow: hidden">
<div style="padding: 20px 24px; font-weight: 700; font-size: 16px">Example rules for a contracting company</div>
<table class="rules" aria-label="Example rules for a contracting company" style="width: 100%; font-size: 15px; line-height: 1.4">
<thead><tr><th scope="col" style="width: 62%; text-align: left; font-size: 14px; color: var(--mute); padding: 10px 12px 10px 24px; font-weight: 600; border-top: 1px solid var(--line)">Action</th><th scope="col" style="width: 38%; text-align: left; font-size: 14px; color: var(--mute); padding: 10px 24px 10px 12px; font-weight: 600; border-top: 1px solid var(--line)">Who decides</th></tr></thead>
<tbody data-reveal="group">
<tr><th scope="row" style="text-align: left; font-weight: 400; padding: 16px 12px 16px 24px; border-top: 1px solid var(--line)">Remind a client about a late invoice</th><td style="padding: 16px 24px 16px 12px; border-top: 1px solid var(--line)"><span style="display: inline-block; padding: 5px 11px; border-radius: 7px; font-weight: 700; background: #53B980; color: #11141F">Runs alone</span></td></tr>
<tr><th scope="row" style="text-align: left; font-weight: 400; padding: 16px 12px 16px 24px; border-top: 1px solid var(--line)">Send a quotation with over 10% discount</th><td style="padding: 16px 24px 16px 12px; border-top: 1px solid var(--line)"><span style="display: inline-block; padding: 5px 11px; border-radius: 7px; font-weight: 700; background: #ADF15B; color: #151823">Sales manager</span></td></tr>
<tr><th scope="row" style="text-align: left; font-weight: 400; padding: 16px 12px 16px 24px; border-top: 1px solid var(--line)">Place an order above $10,000</th><td style="padding: 16px 24px 16px 12px; border-top: 1px solid var(--line)"><span style="display: inline-block; padding: 5px 11px; border-radius: 7px; font-weight: 700; background: #BBB5FA; color: #151823">Two people</span></td></tr>
<tr><th scope="row" style="text-align: left; font-weight: 400; padding: 16px 12px 16px 24px; border-top: 1px solid var(--line)">Change a supplier's bank details</th><td style="padding: 16px 24px 16px 12px; border-top: 1px solid var(--line)"><span style="display: inline-block; padding: 5px 11px; border-radius: 7px; font-weight: 700; background: #FB533C; color: #151823">Blocked</span></td></tr>
</tbody></table>
</div>
</div>
</div>
</section>
  );
}
