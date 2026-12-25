/** @jsxImportSource preact */
import Words from './Words';
export default function Faq() {
  return (
<section style="border-top: 1px solid var(--line)">
<div class="sec" style="max-width: 1280px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: 48px">
<h2 data-words><Words t="Questions we hear first" /></h2>
<div data-reveal="group" style="font-size: 16px">
<details open style="border-bottom: 1px solid var(--line); padding: 0"><summary>What is an AI agent, in plain words?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">A helper with one job. Something happens, like an email or a missed date. It reads what it needs, prepares the next step, and either does it or asks a person.</p></details>
<details style="border-bottom: 1px solid var(--line); padding: 0"><summary>Can it do something we didn’t approve?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">Only the actions you allow. You choose which steps need a yes, and anything you block is out of reach.</p></details>
<details style="border-bottom: 1px solid var(--line); padding: 0"><summary>Do we need our own developers?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">No. We set it up and train your team. If you do have developers, the code is open for them.</p></details>
<details style="border-bottom: 1px solid var(--line); padding: 0"><summary>Do we have to replace everything at once?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">No. Start with the one job that hurts most, then add apps one at a time.</p></details>
<details style="border-bottom: 1px solid var(--line); padding: 0"><summary>How is this different from Zoho or Microsoft 365?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">Those are closed products with a licence for each user. Woxware is open source, shaped to your process, and set up by our team.</p></details>
<details style="border-bottom: 1px solid var(--line); padding: 0"><summary>What if you find nothing worth automating?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">Then we tell you so, and explain why.</p></details>
<details style="border-bottom: 1px solid var(--line); padding: 0"><summary>What if we want to leave?<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></summary><p style="padding-bottom: 20px; color: var(--mute)">Take your data, code and guides with you. Another team can keep running it.</p></details>
</div>
</div>
</section>
  );
}
