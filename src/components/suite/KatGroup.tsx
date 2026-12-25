/** @jsxImportSource preact */
import { site } from '../../data/suite/site';
import Words from './Words';

export default function KatGroup() {
  const { quote, person, results } = site.kat;

  return (
<section id="customers" style="background: var(--soft)">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr)); gap: 56px; align-items: center">
<img data-reveal="photo" src="/images/kat-group.jpg" alt="Construction team reviewing plans on site" style="width: 100%; aspect-ratio: 5 / 4; object-fit: cover; border-radius: 14px; display: block" />
<div data-reveal><h2 data-words><Words t="KAT Group runs on Woxware" /></h2><p style="margin-top: 18px; font-size: 17px; color: var(--mute)">A construction and contracting group running projects in two countries, on one system.</p>
{quote && (<>
<p style="margin-top: 26px; font-size: 20px; line-height: 1.4; font-weight: 600">“{quote}”</p>
<p style="margin-top: 10px; color: var(--mute)">{person}</p>
</>)}
{results.length > 0 && (
<div class="res" style="margin-top: 30px; display: flex; flex-wrap: wrap; gap: 32px">
{results.map((r) => (<div><strong style="font-family: Poppins, sans-serif; font-size: 28px">{r.value}</strong><div style="color: var(--mute)">{r.label}</div></div>))}
</div>
)}
</div>
</div>
</section>
  );
}
