import { useState } from 'react';
import { Link, useRoute } from '../router.jsx';

const links = [
  ['/flowers', 'Flowers'],
  ['/weddings', 'Weddings'],
  ['/about', 'About'],
  ['/journal', 'Journal'],
];

export default function Header() {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);
  const current = (to) => (path === to || path.startsWith(`${to}/`) ? 'page' : undefined);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <Link className="logo" to="/" onClick={close}>Fernhollow</Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Main">
        {links.map(([to, label]) => (
          <Link key={to} to={to} aria-current={current(to)} onClick={close}>{label}</Link>
        ))}
        <Link className="pill" to="/enquire" aria-current={current('/enquire')} onClick={close}>Enquire</Link>
      </nav>
    </header>
  );
}
