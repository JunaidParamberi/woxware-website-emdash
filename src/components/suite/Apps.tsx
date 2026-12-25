/** @jsxImportSource preact */
import { useState } from 'preact/hooks';
import { apps as all, appsByCategory, categories } from '../../data/suite/apps';

export default function Apps() {
  const [filter, setFilter] = useState('All apps');
  const filters = ['All apps', ...categories].map((label) => ({ label, on: filter === label, cls: filter === label ? 'pill on' : 'pill', pick: () => setFilter(label) }));
  const apps = filter === 'All apps' ? all : all.filter((a) => appsByCategory[filter].includes(a.name));

  return (
<section id="apps">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 104px 24px; box-sizing: border-box">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 28px">
<div style="max-width: 596px"><h2>Every app your company needs, already connected</h2><p style="margin-top: 16px; color: var(--mute); font-size: 20px">Start with one. Add the others when you need them. They share the same customers, staff and records.</p></div>
<div role="group" aria-label="Filter apps" class="scr" style="display: flex; flex-wrap: wrap; gap: 8px">{filters.map((f) => (<><button type="button" class={f.cls} aria-pressed={f.on} onClick={f.pick}>{f.label}</button></>))}</div>
</div>
<div class="applist" style="margin-top: 44px; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 350px), 1fr)); gap: 14px">
{apps.map((a) => (<>
<a href="#contact" class="app" style="display: flex; align-items: flex-start; gap: 18px; padding: 24px; border: 1px solid var(--line); border-radius: 14px; background: var(--card); text-decoration: none"><span style={`flex: none; width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; background: ${a.bg}; color: ${a.fg}`}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={a.d}/></svg></span><span><strong style="display: block; font-family: Poppins, sans-serif; font-size: 20px; letter-spacing: -.02em">{a.name}</strong><span style="display: block; margin-top: 4px; font-size: 17px; line-height: 1.45; color: var(--mute)">{a.text}</span></span></a>
</>))}
</div>
<div class="pad" style="flex: 1 1 100%; min-width: 0; border-radius: 16px; background: var(--card); border: 1px solid var(--line); margin-top: 14px; padding: 32px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 24px 48px"><div style="flex: 1 1 320px"><h3 style="font-size: 26px; letter-spacing: -.03em">Keep the tools that work</h3><p style="margin-top: 10px; color: var(--mute)">We connect what your team already uses, and give each agent only the access you agree to.</p></div><div style="flex: 1.4 1 420px; min-width: 0; display: flex; flex-wrap: wrap; gap: 10px"><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">WhatsApp</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Outlook</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Gmail</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Excel</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Google Sheets</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Teams</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Your accounting system</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Your website</span><span style="padding: 12px 18px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Payment gateway</span></div></div>
</div>
</section>
  );
}
