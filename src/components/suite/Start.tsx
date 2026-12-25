/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';
import { animate, inView, stagger } from 'motion';
import { departments } from '../../data/suite/departments';
import Words from './Words';
import { useGlide } from './useGlide';

export default function Start() {
  const [index, setIndex] = useState(0);
  const depts = departments.map((d, i) => ({ label: d.label, on: i === index, cls: i === index ? 'pill on' : 'pill', pick: () => setIndex(i) }));
  const box = useRef<HTMLElement>(null);
  const row = useGlide(index);
  const [seen, setSeen] = useState(false);
  const first = useRef(true);
  // The dashboard bars grow once the section is on screen.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setSeen(true); return; }
    return inView(el.querySelector('[role=img]')!, () => { setSeen(true); }, { amount: 0.6 });
  }, []);
  // Switching team refreshes the three example cards.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = box.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animate(el.querySelectorAll('.ex'), { opacity: [0, 1], transform: ['translateY(8px)', 'translateY(0px)'] }, { duration: 0.4, delay: stagger(0.07), ease: [0.2, 0.7, 0.3, 1] });
  }, [index]);
  const current = departments[index];
  const rising = current.v[7] > current.v[0];
  const dept = {
    ...current,
    trend: `${current.kpi}, ${rising ? 'rising' : 'falling'} after agents start`,
    bars: current.v.map((h, i) => ({ h: seen ? h + '%' : '0%', c: i < 4 ? '#C9D1DE' : '#53B980', d: `${i * 0.05}s` })),
  };

  return (
<section ref={box} id="start" class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box">
<h2 style="max-width: 860px" data-words><Words t="Become an AI-native company, one step at a time" /></h2>
<div ref={row} role="group" aria-label="Choose a team" class="scr glide" style="margin-top: 30px; display: flex; flex-wrap: wrap; gap: 8px"><span class="glider" aria-hidden="true"></span>{depts.map((d) => (<><button type="button" class={d.cls} aria-pressed={d.on} onClick={d.pick}>{d.label}</button></>))}</div>
<div data-reveal="group" style="margin-top: 26px; display: flex; flex-wrap: wrap; gap: 16px">
<div class="pad" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 14px; background: #BBB5FA; color: #151823"><div><h3 style="font-size: 24px; letter-spacing: -.035em; line-height: 1.2">Consult</h3><p style="margin-top: 10px">We study how your company works and show you where AI can save the most time.</p></div>
<div class="ex" style="margin-top: auto; min-height: 236px; box-sizing: border-box; background: #fff; color: #151823; border-radius: 12px; padding: 20px; font-size: 15px; line-height: 1.4"><div style="font-size: 14px; color: #4C5566">What we often find</div><strong style="display: block; margin-top: 4px; font-size: 17px; line-height: 1.35">{dept.found}</strong><div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #D5DED0; font-size: 14px; color: #4C5566">Best place to start</div><div style="margin-top: 2px; font-weight: 600">{dept.first}</div></div></div>
<div class="pad" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 14px; background: #53B980; color: #11141F"><div><h3 style="font-size: 24px; letter-spacing: -.035em; line-height: 1.2">Build</h3><p style="margin-top: 10px">We set up AI agents on one platform, with clear limits and a person checking every key step.</p></div>
<div class="ex" style="margin-top: auto; min-height: 236px; box-sizing: border-box; background: #fff; color: #151823; border-radius: 12px; padding: 20px; font-size: 15px; line-height: 1.4"><div style="font-size: 14px; color: #4C5566">Your {dept.agent}</div><strong style="display: block; margin-top: 4px; font-size: 17px; line-height: 1.35">{dept.does}</strong><div style="margin-top: 16px; padding: 12px 14px; border-radius: 9px; background: #ADF15B"><span style="font-size: 14px">A person checks</span><div style="font-weight: 700">{dept.check}</div></div></div></div>
<div class="pad" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 14px; background: #1C2F66; color: #fff"><div><h3 style="font-size: 24px; letter-spacing: -.035em; line-height: 1.2">Grow</h3><p style="margin-top: 10px">Your team does more with the same people, and you see the results on your CEO dashboard.</p></div>
<div class="ex" style="margin-top: auto; min-height: 236px; box-sizing: border-box; background: #fff; color: #151823; border-radius: 12px; padding: 20px; font-size: 15px; line-height: 1.4"><div style="display: flex; justify-content: space-between; gap: 12px; font-size: 14px; color: #4C5566"><span>CEO dashboard</span><span>Example</span></div><strong style="display: block; margin-top: 4px; font-size: 17px; line-height: 1.35">{dept.kpi}</strong><div role="img" aria-label={dept.trend} style="margin-top: 18px; height: 78px; display: flex; align-items: flex-end; gap: 8px; border-bottom: 1.5px solid #151823">{dept.bars.map((b) => (<><i style={`flex: 1; height: ${b.h}; background: ${b.c}; transition: height .6s cubic-bezier(.2,.7,.3,1) ${b.d}`}></i></>))}</div><div style="margin-top: 8px; display: flex; justify-content: space-between; font-size: 14px; color: #4C5566"><span>Before</span><span>With agents</span></div></div></div>
</div>
</section>
  );
}
