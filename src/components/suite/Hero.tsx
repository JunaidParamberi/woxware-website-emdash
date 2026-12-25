/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { apps } from '../../data/suite/apps';
import { pixels } from '../../data/suite/pixels';

const rail = apps.slice(0, 7).map((a, i) => ({ d: a.d, rb: i === 0 ? '#ADF15B' : '#2A3044', rf: i === 0 ? '#151823' : '#DDE4EE' }));
const heroSteps = [
  { a: 'Found the client:', b: 'existing account, good history', delay: '0.3s' },
  { a: 'Checked availability:', b: '23 electricians free from 5 January', delay: '0.8s' },
  { a: 'Prepared the quotation:', b: 'your template, 12% discount', delay: '1.3s' },
];
const states = {
  waiting: { tag: 'Needs approval', tagBg: '#BBB5FA', signed: 'Waiting', resultTitle: 'Waiting for you', resultText: 'The discount is over your 10% limit, so a manager has to approve it.' },
  approved: { tag: 'Sent', tagBg: '#53B980', signed: 'You, just now', resultTitle: 'Approved and sent', resultText: 'The client has the quotation, and the deal is updated in your CRM.' },
  returned: { tag: 'With sales', tagBg: '#FB533C', signed: 'Not approved', resultTitle: 'Sent back for changes', resultText: 'Nothing went to the client. Sales will revise the discount first.' },
};

export default function Hero() {
  const [state, setState] = useState<keyof typeof states>('waiting');
  const { tag, tagBg, signed, resultTitle, resultText } = states[state];
  const tagFg = '#151823';
  const waiting = state === 'waiting';
  const decided = !waiting;
  const approve = () => setState('approved');
  const sendBack = () => setState('returned');
  const reset = () => setState('waiting');

  return (
<section style="position: relative; overflow: hidden; background: var(--soft)">
<div aria-hidden="true" style="position: absolute; left: 50%; bottom: 0; width: 1920px; height: 480px; margin-left: -960px">
{pixels.map((p) => (<><i style={`position: absolute; width: 40px; height: 40px; left: ${p.x}; bottom: ${p.y}; background: ${p.c}`}></i></>))}
</div>
<div class="herop" style="position: relative; max-width: 1280px; margin: 0 auto; padding: 80px 24px 88px; box-sizing: border-box">
<h1 style="font-weight: 700; font-size: clamp(40px, 6.1vw, 86px); line-height: 1.04; letter-spacing: -.05em">The system does the work. <span style="display: block; color: var(--accent)">You make the decisions.</span></h1>
<div style="margin-top: 30px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px 48px">
<p style="flex: 1 1 460px; max-width: 640px; font-size: 21px; color: var(--mute)">We set up business apps and AI agents around the way your company already works. They read the request, prepare the next step, and wait for your yes before anything goes out.</p>
<div class="cta" style="display: flex; flex-wrap: wrap; gap: 12px"><a class="btn" href="#contact">Book a demo</a><a class="btn alt" href="#work" style="background: var(--card)">See it work</a></div>
</div>

<div class="win" style="margin-top: 52px; display: flex; background: var(--card); border: 1px solid var(--line); border-radius: 18px; overflow: hidden">
<div class="rail" aria-hidden="true" style="flex: none; width: 84px; background: #151823; padding: 20px 0; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 14px">
<img src="/images/wox.svg" alt="" style="width: 38px; height: auto; margin-bottom: 8px" />
{rail.map((a) => (<><span style={`width: 44px; height: 44px; border-radius: 11px; display: flex; align-items: center; justify-content: center; background: ${a.rb}; color: ${a.rf}`}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d={a.d}/></svg></span></>))}
</div>
<div style="flex: 1; min-width: 0">
<div class="pad" style="padding: 20px 28px; border-bottom: 1px solid var(--line); display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px 20px"><div><strong style="font-family: Poppins, sans-serif; font-size: 20px; letter-spacing: -.02em">New quotation request</strong><div style="font-size: 16px; color: var(--mute)">CRM, example data</div></div><span role="status" style={`padding: 7px 14px; border-radius: 8px; font-size: 16px; font-weight: 700; background: ${tagBg}; color: ${tagFg}`}>{tag}</span></div>
<div style="display: flex; flex-wrap: wrap">
<div class="pad" style="flex: 1.35 1 420px; min-width: 0; padding: 28px; box-sizing: border-box; display: flex; flex-direction: column; gap: 22px">
<div><div style="font-size: 16px; color: var(--mute)">Email from a client</div><div style="margin-top: 4px; font-weight: 600; font-size: 22px; line-height: 1.35">“Can you supply 20 electricians for three months, starting 5&nbsp;January?”</div></div>
<div style="display: flex; flex-direction: column; gap: 14px">
{heroSteps.map((s) => (<>
<div class="stp" style={`display: flex; gap: 12px; align-items: flex-start; animation-delay: ${s.delay}`}><span style="flex: none; width: 26px; height: 26px; border-radius: 6px; background: #53B980; color: #11141F; display: flex; align-items: center; justify-content: center"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="M5 13l4 4L19 7"/></svg></span><span><span style="color: var(--mute)">{s.a}</span> <strong>{s.b}</strong></span></div>
</>))}
</div>
<div style="border-radius: 12px; background: #ADF15B; color: #151823; padding: 18px 20px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 24px">
<div style="flex: 1 1 260px"><strong style="font-size: 19px">{resultTitle}</strong><div style="line-height: 1.4">{resultText}</div></div>
{waiting && (<><div class="acts" style="display: flex; flex-wrap: wrap; gap: 8px"><button type="button" onClick={approve} style="min-height: 46px; padding: 0 20px; border-radius: 8px; border: 1.5px solid #151823; background: #151823; color: #fff; font-weight: 700">Approve</button><button type="button" onClick={sendBack} style="min-height: 46px; padding: 0 20px; border-radius: 8px; border: 1.5px solid #151823; background: transparent; color: #151823; font-weight: 700">Send back</button></div></>)}
{decided && (<><button type="button" onClick={reset} style="min-height: 46px; padding: 0 20px; border-radius: 8px; border: 1.5px solid #151823; background: transparent; color: #151823; font-weight: 700">Run it again</button></>)}
</div>
</div>
<div class="pad" style="flex: 1 1 300px; min-width: 0; background: var(--soft); padding: 28px; box-sizing: border-box; display: flex; align-items: center; justify-content: center">
<div style="width: 100%; max-width: 340px; background: #fff; color: #151823; border-radius: 6px; padding: 26px; box-sizing: border-box; box-shadow: 0 10px 30px -10px rgba(21,24,35,.3)">
<div style="display: flex; justify-content: space-between; align-items: center"><strong style="font-family: Poppins, sans-serif; font-size: 22px; letter-spacing: -.03em">Quotation</strong><span aria-hidden="true" style="width: 28px; height: 28px; border-radius: 6px; background: #1C2F66"></span></div>
<div style="margin-top: 20px; font-size: 16px"><div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid #D5DED0"><span style="color: #4C5566">Staff</span><strong>20 electricians</strong></div><div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid #D5DED0"><span style="color: #4C5566">Start</span><strong>5 January</strong></div><div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid #D5DED0"><span style="color: #4C5566">Period</span><strong>3 months</strong></div><div style="display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-top: 1px solid #D5DED0; border-bottom: 1px solid #D5DED0"><span style="color: #4C5566">Discount</span><strong>12%</strong></div></div>
<div style="margin-top: 20px; font-size: 16px; color: #4C5566">Signed off by</div><div style="margin-top: 2px; min-height: 30px; font-weight: 700; font-size: 18px; color: #1B6B50">{signed}</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
  );
}
