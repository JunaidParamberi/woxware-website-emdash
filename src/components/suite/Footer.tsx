/** @jsxImportSource preact */
import { menuGroups as groups } from '../../data/suite/apps';

interface Props { email: string; phone: string }

export default function Footer({ email, phone }: Props) {
  return (
<footer style="background: #11141F; color: #F3F7EF; font-size: 17px">
<div style="max-width: 1280px; margin: 0 auto; padding: 64px 24px 32px; box-sizing: border-box">
<div class="two" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 36px">
<div class="full"><strong style="font-family: Poppins, sans-serif; font-size: 24px">woxware</strong><p style="margin-top: 10px; color: #B4BDCB">Open-source business software, set up around you.</p></div>
{groups.map((g) => (<><div><strong>{g.name}</strong>{g.items.map((a) => (<><a href="/#apps" class="nl" style="display: flex; font-weight: 400; color: #B4BDCB; min-height: 38px">{a.name}</a></>))}</div></>))}
<div><strong>Contact</strong><p style="margin-top: 8px; color: #B4BDCB">{email && (<><a href={`mailto:${email}`} style="color: #B4BDCB; text-decoration: none">{email}</a><br /></>)}{phone && (<><a href={`tel:${phone.replace(/\s/g, '')}`} style="color: #B4BDCB; text-decoration: none">{phone}</a><br /></>)}United Arab Emirates</p></div>
</div>
<div style="margin-top: 44px; padding-top: 22px; border-top: 1px solid #343B50; color: #B4BDCB; font-size: 16px">© 2026 Woxware</div>
</div>
</footer>
  );
}
