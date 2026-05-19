'use client';
import { useState, useEffect } from 'react';
import { IconHome } from './icons';

const LINKS = [
  { label: 'Rooms',     href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery',   href: '#gallery' },
  { label: 'Contact',   href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <a href="#" className="nav-logo">
          <IconHome />
          <span>Casa Bella</span>
        </a>

        <ul className="nav-links">
          {LINKS.map(({ label, href }) => (
            <li key={label} className="nav-link-anim">
              <a href={href}>{label}</a>
            </li>
          ))}
        </ul>

        <a href="#booking" className="nav-book">Reserve</a>

        <button
          className={`nav-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      <div className={`nav-mobile${menuOpen ? ' open' : ''}`}>
        {LINKS.map(({ label, href }) => (
          <a key={label} href={href} onClick={close}>{label}</a>
        ))}
        <a href="#booking" className="btn-gold" onClick={close}>Reserve a Room</a>
      </div>
    </>
  );
}
