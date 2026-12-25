/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { departments } from '../../data/suite/departments';

export default function Start() {
  const [index, setIndex] = useState(0);
  const depts = departments.map((d, i) => ({ label: d.label, on: i === index, cls: i === index ? 'pill on' : 'pill', pick: () => setIndex(i) }));
  const current = departments[index];
  const rising = current.v[7] > current.v[0];
  const dept = {
    ...current,
    trend: `${current.kpi}, ${rising ? 'rising' : 'falling'} after agents start`,
    bars: current.v.map((h, i) => ({ h: h + '%', c: i < 4 ? '#C9D1DE' : '#53B980' })),
  };

  return (
<section id="start" class="sec" style="max-width: 1280px; margin: 0 auto; padding: 104px 24px; box-sizing: border-box">
<h2 style="max-width: 860px">Become an <span style="white-space: nowrap">AI-native</span> company, one step at a time</h2>
<div role="group" aria-label="Choose a team" class="scr" style="margin-top: 30px; display: flex; flex-wrap: wrap; gap: 8px">{depts.map((d) => (<><button type="button" class={d.cls} aria-pressed={d.on} onClick={d.pick}>{d.label}</button></>))}</div>
<div style="margin-top: 26px; display: flex; flex-wrap: wrap; gap: 16px">
<div class="pad" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 16px; background: #BBB5FA; color: #151823"><div><h3 style="font-size: 30px; letter-spacing: -.035em; line-height: 1.2">Consult</h3><p style="margin-top: 10px">We study how your company works and show you where AI can save the most time.</p></div>
<div style="margin-top: auto; min-height: 236px; box-sizing: border-box; background: #fff; color: #151823; border-radius: 12px; padding: 20px; font-size: 17px; line-height: 1.4"><div style="font-size: 15px; color: #4C5566">What we often find</div><strong style="display: block; margin-top: 4px; font-size: 20px; line-height: 1.35">{dept.found}</strong><div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid #D5DED0; font-size: 15px; color: #4C5566">Best place to start</div><div style="margin-top: 2px; font-weight: 600">{dept.first}</div></div></div>
<div class="pad" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 16px; background: #53B980; color: #11141F"><div><h3 style="font-size: 30px; letter-spacing: -.035em; line-height: 1.2">Build</h3><p style="margin-top: 10px">We set up AI agents on one platform, with clear limits and a person checking every key step.</p></div>
<div style="margin-top: auto; min-height: 236px; box-sizing: border-box; background: #fff; color: #151823; border-radius: 12px; padding: 20px; font-size: 17px; line-height: 1.4"><div style="font-size: 15px; color: #4C5566">Your {dept.agent}</div><strong style="display: block; margin-top: 4px; font-size: 20px; line-height: 1.35">{dept.does}</strong><div style="margin-top: 16px; padding: 12px 14px; border-radius: 9px; background: #ADF15B"><span style="font-size: 15px">A person checks</span><div style="font-weight: 700">{dept.check}</div></div></div></div>
<div class="pad" style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 16px; background: #1C2F66; color: #fff"><div><h3 style="font-size: 30px; letter-spacing: -.035em; line-height: 1.2">Grow</h3><p style="margin-top: 10px">Your team does more with the same people, and you see the results on your CEO dashboard.</p></div>
<div style="margin-top: auto; min-height: 236px; box-sizing: border-box; background: #fff; color: #151823; border-radius: 12px; padding: 20px; font-size: 17px; line-height: 1.4"><div style="display: flex; justify-content: space-between; gap: 12px; font-size: 15px; color: #4C5566"><span>CEO dashboard</span><span>Example</span></div><strong style="display: block; margin-top: 4px; font-size: 20px; line-height: 1.35">{dept.kpi}</strong><div role="img" aria-label={dept.trend} style="margin-top: 18px; height: 78px; display: flex; align-items: flex-end; gap: 8px; border-bottom: 1.5px solid #151823">{dept.bars.map((b) => (<><i style={`flex: 1; height: ${b.h}; background: ${b.c}; transition: height .35s ease`}></i></>))}</div><div style="margin-top: 8px; display: flex; justify-content: space-between; font-size: 15px; color: #4C5566"><span>Before</span><span>With agents</span></div></div></div>
</div>
</section>
  );
}
