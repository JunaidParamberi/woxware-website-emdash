/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';
import { animate, stagger } from 'motion';
import { useGlide } from './useGlide';
import { apps as all, appsByCategory, categories } from '../../data/suite/apps';
import Words from './Words';

export default function Apps() {
  const [filter, setFilter] = useState('All apps');
  const filters = ['All apps', ...categories].map((label) => ({ label, on: filter === label, cls: filter === label ? 'pill on' : 'pill', pick: () => setFilter(label) }));
  const row = useGlide(filter);
  const list = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  // A new filter deals the matching cards back in, one after another.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = list.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animate(el.querySelectorAll(':scope > a'), { opacity: [0, 1], transform: ['translateY(14px) scale(.98)', 'translateY(0px) scale(1)'] }, { duration: 0.45, delay: stagger(0.035), ease: [0.2, 0.7, 0.3, 1] });
  }, [filter]);
  const apps = filter === 'All apps' ? all : all.filter((a) => appsByCategory[filter].includes(a.name));

  return (
<section id="apps">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box">
<div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 28px">
<div data-reveal style="max-width: 596px"><h2 data-words><Words t="Every app your company needs, already connected" /></h2><p style="margin-top: 16px; color: var(--mute); font-size: 17px">Start with one. Add the others when you need them. They share the same customers, staff and records.</p></div>
<div ref={row} role="group" aria-label="Filter apps" class="scr glide" style="display: flex; flex-wrap: wrap; gap: 8px"><span class="glider" aria-hidden="true"></span>{filters.map((f) => (<><button type="button" class={f.cls} aria-pressed={f.on} onClick={f.pick}>{f.label}</button></>))}</div>
</div>
<div ref={list} class="applist" data-reveal="group" style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 350px), 1fr)); gap: 14px">
{apps.map((a) => (<>
<a href="#contact" class="app" style="display: flex; align-items: flex-start; gap: 16px; padding: 20px; border: 1px solid var(--line); border-radius: 14px; background: var(--card); text-decoration: none"><span style={`flex: none; width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; background: ${a.bg}; color: ${a.fg}`}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={a.d}/></svg></span><span><strong style="display: block; font-family: Poppins, sans-serif; font-size: 17px; letter-spacing: -.02em">{a.name}</strong><span style="display: block; margin-top: 4px; font-size: 15px; line-height: 1.45; color: var(--mute)">{a.text}</span></span></a>
</>))}
</div>
<div class="pad" data-reveal style="flex: 1 1 100%; min-width: 0; border-radius: 14px; background: var(--card); border: 1px solid var(--line); margin-top: 14px; padding: 32px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 24px 48px"><div style="flex: 1 1 320px"><h3 style="font-size: 22px; letter-spacing: -.03em">Keep the tools that work</h3><p style="margin-top: 10px; color: var(--mute)">We connect what your team already uses, and give each agent only the access you agree to.</p></div><div style="flex: 1.4 1 420px; min-width: 0; display: flex; flex-wrap: wrap; gap: 10px"><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">WhatsApp</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Outlook</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Gmail</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Excel</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Google Sheets</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Teams</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Your accounting system</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Your website</span><span style="padding: 8px 14px; border-radius: 10px; border: 1px solid var(--line); background: var(--soft); font-weight: 600">Payment gateway</span></div></div>
</div>
</section>
  );
}
