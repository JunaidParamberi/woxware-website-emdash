/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';
import { animate, stagger } from 'motion';
import { included, packages, subscribeLinks } from '../../data/suite/packages';
import { useGlide } from './useGlide';
import Words from './Words';

type Billing = 'monthly' | 'yearly';

const money = (n: number) => `AED ${n.toLocaleString('en-US')}`;
const check = 'M5 13l4 4L19 7';

// Small pixel marks in each card's corner, as in the rest of the page.
const pixels: { r: number; t: number; c: string }[][] = [
  [{ r: 0, t: 0, c: '#BBB5FA' }, { r: 26, t: 0, c: '#CDEBC0' }, { r: 0, t: 26, c: '#53B980' }],
  [{ r: 0, t: 0, c: '#ADF15B' }, { r: 26, t: 0, c: '#53B980' }, { r: 52, t: 0, c: '#BBB5FA' }, { r: 104, t: 0, c: '#ADF15B' }, { r: 0, t: 26, c: '#BBB5FA' }, { r: 26, t: 26, c: '#ADF15B' }, { r: 0, t: 52, c: '#53B980' }, { r: 52, t: 26, c: '#53B980' }, { r: 0, t: 78, c: '#ADF15B' }],
  [{ r: 0, t: 0, c: '#53B980' }, { r: 26, t: 0, c: '#ADF15B' }, { r: 52, t: 0, c: '#BBB5FA' }, { r: 0, t: 26, c: '#ADF15B' }],
];

export default function Pricing() {
  const [billing, setBilling] = useState<Billing>('monthly');
  const yearly = billing === 'yearly';
  const grid = useRef<HTMLDivElement>(null);
  const row = useGlide(billing);
  const first = useRef(true);

  // Switching billing rolls the prices over, so the change is easy to notice.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = grid.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    animate(el.querySelectorAll('.pp'), { opacity: [0, 1], transform: ['translateY(10px)', 'translateY(0px)'] }, { duration: 0.35, delay: stagger(0.05), ease: [0.2, 0.7, 0.3, 1] });
  }, [billing]);

  const option = (value: Billing, label: string, badge?: string) => {
    const on = billing === value;
    return (
      <button type="button" aria-pressed={on} onClick={() => setBilling(value)} style={`min-height: 44px; padding: 0 18px; border-radius: 8px; border: 0; display: inline-flex; align-items: center; gap: 8px; font-weight: 600; font-size: 15px; transition: background .2s, color .3s; background: ${on ? '#1C2F66' : 'transparent'}; color: ${on ? '#fff' : 'var(--ink)'}`}>
        {label}
        {badge && <span style={`padding: 2px 8px; border-radius: 6px; font-size: 12px; font-weight: 700; background: ${on ? '#ADF15B' : '#CDEBC0'}; color: #151823`}>{badge}</span>}
      </button>
    );
  };

  return (
<section id="pricing" style="border-top: 1px solid var(--line)">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box">
<div data-reveal style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 24px 48px">
<div style="max-width: 640px"><h2 data-words><Words t="Pay for the work, not for every login" /></h2>
<p style="margin-top: 16px; font-size: 17px; color: var(--mute)">Every package includes the same apps and AI agents. The difference is the size of your cloud server. The software is open source, so there is no fee for each user.</p></div>
<div ref={row} class="glide" role="group" aria-label="Billing period" style="--gr: 8px; display: inline-flex; gap: 4px; padding: 4px; border-radius: 12px; border: 1px solid var(--line); background: var(--card)"><span class="glider" aria-hidden="true"></span>{option('monthly', 'Monthly')}{option('yearly', 'Yearly', '2 months free')}</div>
</div>

<div ref={grid} data-reveal="group" style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 310px), 1fr)); gap: 18px">
{packages.map((p, i) => {
  const featured = p.id === 'growth';
  const price = yearly ? p.yearly : p.monthly;
  const href = subscribeLinks[p.id][billing];
  const mute = featured ? '#D5DDF2' : 'var(--mute)';
  const line = featured ? '#4A5B91' : 'var(--line)';
  const tick = featured ? '#ADF15B' : i === 0 ? '#BBB5FA' : '#53B980';
  return (
<article class={featured ? 'price lift' : 'price'} style={`position: relative; overflow: hidden; box-sizing: border-box; display: flex; flex-direction: column; padding: 30px 26px 26px; border-radius: 14px; background: ${featured ? '#1C2F66' : 'var(--card)'}; color: ${featured ? '#FFFFFF' : 'var(--ink)'}; border: 1px solid ${featured ? '#1C2F66' : 'var(--line)'}`}>
<div aria-hidden="true" data-pixels style="position: absolute; right: 0; top: 0; width: 130px; height: 104px">{pixels[i].map((x) => <i style={`position: absolute; width: 26px; height: 26px; right: ${x.r}px; top: ${x.t}px; background: ${x.c}`}></i>)}</div>
<h3 style="position: relative; font-size: 24px; letter-spacing: -.035em">{p.name}</h3>
<p style={`position: relative; margin-top: 8px; min-height: 48px; max-width: 230px; line-height: 1.5; color: ${mute}`}>{p.tagline}</p>
<div class="pp" style="margin-top: 18px; display: flex; flex-wrap: wrap; align-items: baseline; gap: 0 8px"><strong style="font-family: Poppins, sans-serif; font-size: clamp(32px, 2.8vw, 38px); letter-spacing: -.05em; line-height: 1.2; font-variant-numeric: tabular-nums">{money(price)}</strong><span style={`color: ${mute}`}>{yearly ? 'per year' : 'per month'}</span></div>
<div class="pp" style={`margin-top: 4px; min-height: 24px; font-size: 14px; font-weight: 600; color: ${featured ? '#ADF15B' : 'var(--accent)'}`}>{yearly ? `You save ${money(p.monthly * 12 - p.yearly)}, 2 months free` : `Or ${money(p.yearly)} a year, 2 months free`}</div>
<a class={featured ? 'btn' : 'btn alt'} href={href} aria-label={`Subscribe to ${p.name}, ${money(price)} ${yearly ? 'per year' : 'per month'}`} style="margin-top: 22px">Subscribe</a>
<dl style={`margin: 24px 0 0; padding-top: 14px; border-top: 1px solid ${line}; font-size: 15px`}>
{[['Server', p.server], ['Processor', p.cpu], ['Memory', p.memory], ['Storage', p.storage]].map(([k, v]) => (
<div style="display: flex; justify-content: space-between; gap: 12px; padding: 7px 0"><dt style={`color: ${mute}`}>{k}</dt><dd style="margin: 0; font-weight: 600">{v}</dd></div>
))}
</dl>
<div style={`margin-top: 14px; display: flex; align-items: center; gap: 10px; font-size: 14px; color: ${mute}`}><span aria-hidden="true" style={`flex: none; width: 20px; height: 20px; border-radius: 5px; background: ${tick}; color: #11141F; display: flex; align-items: center; justify-content: center`}><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d={check}/></svg></span>Every app and AI agent included</div>
</article>
  );
})}
</div>

<div data-reveal class="pad" style="margin-top: 18px; padding: 30px; border-radius: 14px; background: var(--soft); border: 1px solid var(--line)">
<h3 style="font-size: 20px; letter-spacing: -.03em">Everything included in every package</h3>
<ul style="list-style: none; margin: 18px 0 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr)); gap: 16px 32px">
{included.map((s) => (
<li style="display: flex; gap: 12px"><span aria-hidden="true" style="flex: none; margin-top: 2px; width: 22px; height: 22px; border-radius: 6px; background: #53B980; color: #11141F; display: flex; align-items: center; justify-content: center"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2"><path d={check}/></svg></span><span><strong style="display: block">{s.name}</strong><span style="color: var(--mute); font-size: 15px">{s.text}</span></span></li>
))}
</ul>
</div>

<div data-reveal style="margin-top: 24px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px 48px">
<ul style="flex: 1 1 520px; list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 14px; color: var(--mute)">
<li>Subscriptions renew automatically. You can cancel online at any time and keep access until the end of the paid period.</li>
<li>One subscription per email address. Anyone who subscribes again with the same email is sent to their existing account.</li>
<li>By subscribing you agree to the <a href="/terms" style="color: inherit">terms of service</a>. See the <a href="/refunds" style="color: inherit">refund policy</a>.</li>
</ul>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 12px 16px"><span style="font-weight: 600">Questions before paying?</span><a class="btn alt" href="#contact">Talk to us</a></div>
</div>
</div>
</section>
  );
}
