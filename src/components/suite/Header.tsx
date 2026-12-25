/** @jsxImportSource preact */
import { useEffect, useState } from 'preact/hooks';
import { menuGroups as groups } from '../../data/suite/apps';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const menuIcon = menuOpen ? 'M5 5l14 14M19 5L5 19' : 'M4 7h16M4 12h16M4 17h16';
  const toggleTheme = () => {
    const dark = document.getElementById('top')!.classList.toggle('dark');
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light');
    } catch {}
  };
  useEffect(() => {
    if (!menuOpen) return;
    const close = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [menuOpen]);

  return (
<header style="position: sticky; top: 0; z-index: 20; border-bottom: 1px solid var(--line); background: var(--bg)">
<nav aria-label="Main" class="bar" style="max-width: 1280px; margin: 0 auto; padding: 14px 24px; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 28px; font-size: 17px">
<a href="#top" style="display: flex; align-items: center; gap: 10px; text-decoration: none; font-family: Poppins, sans-serif; font-weight: 700; font-size: 24px; letter-spacing: -.03em"><img src="/images/wox.svg" alt="" style="width: 36px; height: auto" />woxware</a>
<div class="desk" style="display: flex; flex-wrap: wrap; gap: 4px 28px">
<button type="button" class="nl" aria-expanded={menuOpen} onClick={toggleMenu}>Products <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button>
<a class="nl" href="#work">Industries</a>
<a class="nl" href="#project">How we work</a>
<a class="nl" href="#customers">Customers</a>
<a class="nl" href="#pricing">Pricing</a>
</div>
<div style="display: flex; align-items: center; gap: 12px">
<button type="button" onClick={toggleTheme} aria-label="Switch between light and dark" style="width: 46px; height: 46px; border-radius: 10px; border: 1.5px solid var(--line); background: transparent; display: inline-flex; align-items: center; justify-content: center"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/></svg></button>
<a class="btn desk" href="#contact" style="min-height: 46px; padding: 0 20px; font-size: 16px">Book a demo</a>
<button type="button" class="mob" aria-label="Menu" aria-expanded={menuOpen} onClick={toggleMenu} style="width: 46px; height: 46px; border-radius: 10px; border: 1.5px solid #ADF15B; background: #ADF15B; color: #151823; align-items: center; justify-content: center"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d={menuIcon}/></svg></button>
</div>
</nav>
{menuOpen && (<>
<div style="position: absolute; left: 0; right: 0; top: 100%; background: var(--card); border-top: 1px solid var(--line); max-height: calc(100vh - 74px); overflow-y: auto; border-bottom: 1px solid var(--line); box-shadow: 0 24px 40px rgba(21,24,35,.14)">
<div class="two pad" style="max-width: 1280px; margin: 0 auto; padding: 32px 24px; box-sizing: border-box; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 32px">
<div class="mob full" style="flex-wrap: wrap; gap: 0 24px; font-size: 19px; border-bottom: 1px solid var(--line); padding-bottom: 16px"><a class="nl" onClick={toggleMenu} href="#work">Industries</a><a class="nl" onClick={toggleMenu} href="#project">How we work</a><a class="nl" onClick={toggleMenu} href="#customers">Customers</a><a class="nl" onClick={toggleMenu} href="#pricing">Pricing</a><a class="btn" onClick={toggleMenu} href="#contact" style="width: 100%; margin-top: 12px">Book a demo</a></div>
{groups.map((g) => (<>
<div><div style="font-weight: 700; font-size: 16px; color: var(--accent); margin-bottom: 10px">{g.name}</div>
{g.items.map((a) => (<>
<a href="#apps" onClick={toggleMenu} class="nl" style="display: flex; gap: 12px; min-height: 48px"><span style={`flex: none; width: 32px; height: 32px; border-radius: 8px; display: flex; align-items: center; justify-content: center; background: ${a.bg}; color: ${a.fg}`}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d={a.d}/></svg></span>{a.name}</a>
</>))}</div>
</>))}
</div>
</div>
</>)}
</header>
  );
}
