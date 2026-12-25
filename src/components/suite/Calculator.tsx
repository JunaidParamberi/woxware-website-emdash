/** @jsxImportSource preact */
import { useState } from 'preact/hooks';

export default function Calculator() {
  const [hours, setHours] = useState(6);
  const [people, setPeople] = useState(5);
  const [rate, setRate] = useState(50);
  const [share, setShare] = useState(60);
  const read = (set: (n: number) => void) => (e: Event) => set(Number((e.target as HTMLInputElement).value));
  const set_hours = read(setHours), set_people = read(setPeople), set_rate = read(setRate), set_share = read(setShare);
  const vHours = hours, vPeople = people, vRate = `AED ${rate}`, vShare = `${share}%`;
  const WORKING_WEEKS = 46;
  const back = (hours * people * WORKING_WEEKS * share) / 100;
  const format = (n: number) => Math.round(n).toLocaleString('en-US');
  const hoursBack = format(back), moneyBack = format(back * rate);

  return (
<section id="worth" class="sec" style="max-width: 1280px; margin: 0 auto; padding: 104px 24px; box-sizing: border-box">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr)); gap: 48px 72px; align-items: center">
<div><h2>What is that one job costing you?</h2><p style="margin-top: 16px; font-size: 20px; color: var(--mute)">Think of one repeated task, like chasing timesheets or typing up quotations. Move the sliders.</p>
<div style="margin-top: 32px; display: flex; flex-direction: column; gap: 14px"><div><div style="display: flex; justify-content: space-between; gap: 16px"><label for="c1">Hours each person spends on it per week</label><strong>{vHours}</strong></div><input id="c1" type="range" min="1" max="30" step="1" value={hours} onInput={set_hours} /></div><div><div style="display: flex; justify-content: space-between; gap: 16px"><label for="c2">People doing it</label><strong>{vPeople}</strong></div><input id="c2" type="range" min="1" max="50" step="1" value={people} onInput={set_people} /></div><div><div style="display: flex; justify-content: space-between; gap: 16px"><label for="c3">Cost of one hour of their time</label><strong>{vRate}</strong></div><input id="c3" type="range" min="10" max="200" step="5" value={rate} onInput={set_rate} /></div><div><div style="display: flex; justify-content: space-between; gap: 16px"><label for="c4">How much an agent could take over</label><strong>{vShare}</strong></div><input id="c4" type="range" min="10" max="90" step="5" value={share} onInput={set_share} /></div></div></div>
<div class="pad" style="background: #ADF15B; color: #151823; border-radius: 16px; padding: 44px; box-sizing: border-box"><div style="font-size: 19px; font-weight: 600">Time you could get back each year</div><div role="status" style="font-family: Poppins, sans-serif; font-weight: 700; font-size: clamp(42px, 5.4vw, 72px); letter-spacing: -.04em; line-height: 1.1">{hoursBack} hours</div><div style="margin-top: 26px; padding-top: 22px; border-top: 1.5px solid #151823; font-size: 19px"><span style="font-weight: 600">Worth about</span><div style="font-family: Poppins, sans-serif; font-weight: 700; font-size: 36px; letter-spacing: -.03em">AED {moneyBack}</div></div><p style="margin-top: 20px; font-size: 17px">A rough guide based on 46 working weeks, before setup and running costs. We check the real numbers with you first.</p></div>
</div>
</section>
  );
}
