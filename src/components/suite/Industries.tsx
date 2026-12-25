/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';
import { animate, stagger } from 'motion';
import { jobs } from '../../data/suite/jobs';
import Words from './Words';
import { useGlide } from './useGlide';

export default function Industries() {
  const [index, setIndex] = useState(0);
  const tabs = jobs.map((x, i) => {
    const on = i === index;
    return { label: x.label, on, pick: () => setIndex(i), bg: on ? '#ADF15B' : 'transparent', fg: on ? '#151823' : '#FFFFFF', bd: on ? '#ADF15B' : '#8E9CC6' };
  });
  const card = useRef<HTMLDivElement>(null);
  const row = useGlide(index);
  const first = useRef(true);
  // On each new industry the photo settles in and the day's steps run in order.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = card.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ease = [0.2, 0.7, 0.3, 1] as const;
    animate(el.querySelector('.photo img')!, { opacity: [0.4, 1], transform: ['scale(1.04)', 'scale(1)'] }, { duration: 0.6, ease });
    animate(el.querySelector('.photo > div')!, { opacity: [0, 1], transform: ['translateY(10px)', 'translateY(0px)'] }, { duration: 0.45, delay: 0.1, ease });
    animate(el.querySelectorAll('ol li'), { opacity: [0, 1], transform: ['translateX(-10px)', 'translateX(0px)'] }, { duration: 0.4, delay: stagger(0.12, { startDelay: 0.15 }), ease });
    animate(el.querySelector('.you')!, { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0px)'] }, { duration: 0.4, delay: 0.75, ease });
  }, [index]);
  const job = { ...jobs[index], steps: jobs[index].steps.map((t, i) => ({ n: i + 1, t })) };

  return (
<section id="work" style="background: #1C2F66; color: #fff">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box">
<h2 style="max-width: 760px" data-words><Words t="Pick your industry. See a normal day, handled." /></h2>
<div ref={row} role="group" aria-label="Choose an industry" class="scr glide" style="margin-top: 32px; display: flex; flex-wrap: wrap; gap: 8px; --g: #ADF15B"><span class="glider" aria-hidden="true"></span>{tabs.map((t) => (<><button type="button" aria-pressed={t.on} onClick={t.pick} style={`min-height: 44px; padding: 0 18px; border-radius: 10px; font-weight: 600; transition: color .3s, border-color .3s; border: 1.5px solid ${t.bd}; background: ${t.bg}; color: ${t.fg}`}>{t.label}</button></>))}</div>
<div ref={card} data-reveal style="margin-top: 28px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); background: var(--card); color: var(--ink); border-radius: 14px; overflow: hidden">
<div class="photo" style="position: relative; min-height: 400px; display: flex; align-items: flex-end; padding: 24px; box-sizing: border-box"><img src={job.img} alt={job.alt} style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover" /><div style="position: relative; background: #fff; color: #151823; border-radius: 12px; padding: 20px 22px"><div style="font-weight: 700; font-size: 14px; color: #1B6B50">You say it once</div><p style="margin-top: 4px; font-weight: 600; font-size: 17px; line-height: 1.4">“{job.brief}”</p></div></div>
<div style="padding: clamp(24px, 4vw, 48px); display: flex; flex-direction: column; justify-content: center">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px 16px; padding-bottom: 14px; font-size: 14px; color: var(--mute)"><span>{job.when}</span><span>Example</span></div>
<ol style="list-style: none; margin: 0; padding: 0">{job.steps.map((s) => (<><li style="display: flex; gap: 16px; padding: 17px 0; border-bottom: 1px solid var(--line); font-size: 16px"><strong style="flex: none; width: 24px; color: var(--accent)">{s.n}</strong><span>{s.t}</span></li></>))}</ol>
<div class="you" style="margin-top: 24px; background: #ADF15B; color: #151823; border-radius: 12px; padding: 18px 20px; font-size: 16px"><strong>Your part:</strong> {job.you}</div>
</div>
</div>
</div>
</section>
  );
}
