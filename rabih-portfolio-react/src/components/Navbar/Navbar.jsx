import { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLenisRef } from '../../contexts/LenisContext';
import { scrollToHash } from '../../lib/scroll';
import { SITE } from '../../data/site';

const SECTION_LINKS = [
  { label: 'Home', hash: '#hero' },
  { label: 'Services', hash: '#services' },
  { label: 'Watch & Learn', hash: '#watch' },
  { label: 'Results', hash: '#results' },
  { label: 'Ultima Markets', hash: '#ultima' },
  { label: 'Contact us', hash: '#contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lenisRef = useLenisRef();
  const location = useLocation();
  const navigate = useNavigate();

  const closeMenu = useCallback(() => setOpen(false), []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const lenis = lenisRef.current;
    if (lenis) {
      if (open) lenis.stop();
      else lenis.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open, lenisRef]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const handleAnchorClick = (e, hash) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname === '/') {
      const lenis = lenisRef.current;
      const ok = scrollToHash(hash, lenis);
      if (ok) {
        window.history.replaceState(null, '', hash);
      }
      return;
    }

    navigate('/' + hash);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <div className="logo">{SITE.name}</div>

          <nav
            className={`nav${open ? ' open' : ''}`}
            id="main-nav"
            aria-label="Primary"
          >
            {SECTION_LINKS.map((link) => (
              <a
                key={link.hash}
                href={`/${link.hash}`}
                onClick={(e) => handleAnchorClick(e, link.hash)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button className="lang-btn" type="button" aria-label="Switch language">
              عربي
            </button>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="main-nav"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu-overlay${open ? ' open' : ''}`}
        aria-hidden="true"
        onClick={closeMenu}
      />
    </>
  );
}