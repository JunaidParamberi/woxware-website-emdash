/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { jobs } from '../../data/suite/jobs';

export default function Industries() {
  const [index, setIndex] = useState(0);
  const tabs = jobs.map((x, i) => {
    const on = i === index;
    return { label: x.label, on, pick: () => setIndex(i), bg: on ? '#ADF15B' : 'transparent', fg: on ? '#151823' : '#FFFFFF', bd: on ? '#ADF15B' : '#8E9CC6' };
  });
  const job = { ...jobs[index], steps: jobs[index].steps.map((t, i) => ({ n: i + 1, t })) };

  return (
<section id="work" style="background: #1C2F66; color: #fff">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 104px 24px; box-sizing: border-box">
<h2 style="max-width: 760px">Pick your industry. See a normal day, handled.</h2>
<div role="group" aria-label="Choose an industry" class="scr" style="margin-top: 32px; display: flex; flex-wrap: wrap; gap: 8px">{tabs.map((t) => (<><button type="button" aria-pressed={t.on} onClick={t.pick} style={`min-height: 48px; padding: 0 20px; border-radius: 10px; font-weight: 600; border: 1.5px solid ${t.bd}; background: ${t.bg}; color: ${t.fg}`}>{t.label}</button></>))}</div>
<div style="margin-top: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); background: var(--card); color: var(--ink); border-radius: 16px; overflow: hidden">
<div class="photo" style="position: relative; min-height: 460px; display: flex; align-items: flex-end; padding: 24px; box-sizing: border-box"><img src={job.img} alt={job.alt} style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" /><div style="position: relative; background: #fff; color: #151823; border-radius: 12px; padding: 20px 22px"><div style="font-weight: 700; font-size: 16px; color: #1B6B50">You say it once</div><p style="margin-top: 4px; font-weight: 600; font-size: 20px; line-height: 1.4">“{job.brief}”</p></div></div>
<div style="padding: clamp(24px, 4vw, 48px); display: flex; flex-direction: column; justify-content: center">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; padding-bottom: 14px; font-size: 16px; color: var(--mute)"><span>{job.when}</span><span>Example</span></div>
<ol style="list-style: none; margin: 0; padding: 0">{job.steps.map((s) => (<><li style="display: flex; gap: 16px; padding: 17px 0; border-bottom: 1px solid var(--line); font-size: 19px"><strong style="flex: none; width: 24px; color: var(--accent)">{s.n}</strong><span>{s.t}</span></li></>))}</ol>
<div style="margin-top: 24px; background: #ADF15B; color: #151823; border-radius: 12px; padding: 18px 20px; font-size: 19px"><strong>Your part:</strong> {job.you}</div>
</div>
</div>
</div>
</section>
  );
}
