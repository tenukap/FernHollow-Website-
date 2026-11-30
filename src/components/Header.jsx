import { useEffect, useState } from 'react';
import { Link } from '../router.jsx';

export const sections = [
  ['flowers', 'Flowers'],
  ['weddings', 'Weddings'],
  ['about', 'About'],
  ['journal', 'Journal'],
  ['enquire', 'Enquire'],
];

export default function Header({ active = '', solid = false }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const current = (id) => (active === id ? 'location' : undefined);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={solid || open ? 'site-header solid' : 'site-header'}>
      <Link className="logo" to="/" onClick={close}>Fernhollow</Link>
      <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen(!open)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Main">
        {sections.map(([id, label]) => (
          <Link
            key={id}
            className={id === 'enquire' ? 'pill' : undefined}
            to={`/#${id}`}
            aria-current={current(id)}
            onClick={close}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
