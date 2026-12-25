/** @jsxImportSource preact */
import { useEffect, useRef, useState } from 'preact/hooks';
import { menuGroups as groups } from '../../data/suite/apps';
import { loginUrl } from '../../data/suite/packages';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);
  // On a desktop with a mouse, the Products menu also opens on hover. A short
  // delay on leaving lets the pointer travel from the button to the panel.
  const timer = useRef<number | undefined>(undefined);
  const canHover = () => matchMedia('(hover: hover) and (min-width: 961px)').matches;
  const hoverOpen = () => { if (!canHover()) return; clearTimeout(timer.current); timer.current = window.setTimeout(() => setMenuOpen(true), 60); };
  const hoverClose = () => { if (!canHover()) return; clearTimeout(timer.current); timer.current = window.setTimeout(() => setMenuOpen(false), 180); };
  // Phones get their own full-screen sheet instead of the Products panel.
  const [sheetOpen, setSheetOpen] = useState(false);
  const [appsOpen, setAppsOpen] = useState(false);
  const closeSheet = () => { setSheetOpen(false); setAppsOpen(false); };
  useEffect(() => {
    if (!sheetOpen) return;
    const root = document.documentElement;
    root.style.overflow = 'hidden';
    // The sheet starts right under the bar, whatever height the bar has.
    const bar = document.querySelector('.wxnav');
    if (bar) root.style.setProperty('--sheet-top', `${Math.round(bar.getBoundingClientRect().bottom)}px`);
    const key = (e: KeyboardEvent) => e.key === 'Escape' && closeSheet();
    const wide = () => innerWidth > 960 && closeSheet();
    addEventListener('keydown', key);
    addEventListener('resize', wide);
    return () => { root.style.overflow = ''; removeEventListener('keydown', key); removeEventListener('resize', wide); };
  }, [sheetOpen]);
  // Once the page scrolls, the bar turns frosted so content shows softly behind it.
  useEffect(() => {
    const bar = document.querySelector('.wxnav');
    const onScroll = () => bar?.classList.toggle('scrolled', scrollY > 8);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    // A click anywhere outside the header closes the menu.
    const outside = (e: PointerEvent) => { if (!(e.target as Element).closest?.('.wxnav')) setMenuOpen(false); };
    addEventListener('keydown', close);
    addEventListener('pointerdown', outside);
    return () => { removeEventListener('keydown', close); removeEventListener('pointerdown', outside); };
  }, [menuOpen]);

  return (
<header class="wxnav" style="position: sticky; top: 0; z-index: 20; border-bottom: 1px solid var(--line); background: var(--bg)">
<nav aria-label="Main" class="bar" style="max-width: 1280px; margin: 0 auto; padding: 14px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 28px; font-size: 15px">
<a href="#top" aria-label="Woxware home" style="display: flex; align-items: center; min-height: 44px"><img class="wxlogo" src="/media/logo.svg" alt="Woxware" width="140" height="22" style="height: 22px; width: auto" /></a>
<div class="desk" style="display: flex; flex-wrap: wrap; gap: 4px 28px">
<button type="button" class="nl prod" aria-expanded={menuOpen} aria-controls="wxmenu" onClick={toggleMenu} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>Products <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>
<a class="nl" href="#work">Industries</a>
<a class="nl" href="#project">How we work</a>
<a class="nl" href="#customers">Customers</a>
<a class="nl" href="#pricing">Pricing</a>
</div>
<div style="display: flex; align-items: center; gap: 12px">
<a class="nl desk" href={loginUrl}>Log in</a>
<a class="btn desk" href="#contact" style="min-height: 44px; padding: 0 20px; font-size: 14px">Book a demo</a>
<button type="button" class={sheetOpen ? 'mob burger open' : 'mob burger'} aria-label={sheetOpen ? 'Close menu' : 'Open menu'} aria-expanded={sheetOpen} aria-controls="wxsheet" onClick={() => (sheetOpen ? closeSheet() : setSheetOpen(true))}><i></i><i></i><i></i></button>
</div>
</nav>
<div class="wxprog" aria-hidden="true"></div>
<div id="wxmenu" class={menuOpen ? 'wxmenu open' : 'wxmenu'} onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
<div class="mm">
<div class="mm-groups">
{groups.map((g, gi) => (
<div class="mm-group">
<div class="mm-label stg" style={`--i:${gi * 4}`}>{g.name}</div>
{g.items.map((a, i) => (
<a href="#apps" onClick={closeMenu} class="mi stg" style={`--i:${gi * 4 + i + 1}`}>
<span class="ic" style={`background: ${a.bg}; color: ${a.fg}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={a.d}/></svg></span>
<span><b>{a.name}</b><small>{a.text}</small></span>
</a>
))}
</div>
))}
</div>
<aside class="mm-feat stg" style="--i:6">
<div aria-hidden="true" class="mm-px"><i style="right: 0; top: 0; background: #ADF15B"></i><i style="right: 22px; top: 0; background: #53B980"></i><i style="right: 0; top: 22px; background: #BBB5FA"></i><i style="right: 44px; top: 0; background: #BBB5FA"></i><i style="right: 22px; top: 44px; background: #ADF15B"></i></div>
<span class="mm-tag">Every package</span>
<strong>All 12 apps and the AI agents, one system</strong>
<p>Start with the job that costs you most. Add the rest when you are ready. No fee for each user.</p>
<a href="#apps" onClick={closeMenu} class="mm-go">See every app <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
<a href="#pricing" onClick={closeMenu} class="mm-go">Compare packages <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>
</aside>
</div>
</div>
<div id="wxsheet" class={sheetOpen ? 'sheet open' : 'sheet'}>
<nav aria-label="Menu" class="sh-list">
<button type="button" class="sh-row stg" style="--i:1" aria-expanded={appsOpen} onClick={() => setAppsOpen(!appsOpen)}>Products<span class="sh-meta">12 apps<span class="sh-arrow sh-chev"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></span></span></button>
<div class={appsOpen ? 'sh-apps open' : 'sh-apps'}><div><div class="sh-grid">
{groups.flatMap((g) => g.items).map((a) => (
<a href="#apps" onClick={closeSheet} class="sh-app"><span class="ic" style={`background: ${a.bg}; color: ${a.fg}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={a.d}/></svg></span>{a.name}</a>
))}
</div></div></div>
<a class="sh-row stg" style="--i:2" href="#work" onClick={closeSheet}>Industries<span class="sh-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
<a class="sh-row stg" style="--i:3" href="#project" onClick={closeSheet}>How we work<span class="sh-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
<a class="sh-row stg" style="--i:4" href="#customers" onClick={closeSheet}>Customers<span class="sh-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
<a class="sh-row stg" style="--i:5" href="#pricing" onClick={closeSheet}>Pricing<span class="sh-arrow"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>
</nav>
<div class="sh-foot stg" style="--i:7"><a class="btn alt" href={loginUrl}>Log in</a><a class="btn" href="#contact" onClick={closeSheet}>Book a demo</a></div>
</div>
</header>
  );
}
