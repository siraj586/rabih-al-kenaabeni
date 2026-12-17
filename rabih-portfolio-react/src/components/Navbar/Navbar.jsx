import { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLenisRef } from '../../contexts/LenisContext';
import { scrollToHash } from '../../lib/scroll';
import { SITE } from '../../data/site';
import { useLanguage } from '../../contexts/LanguageContext';

const SECTION_LINKS = [
  { key: 'nav.home', hash: '#hero' },
  { key: 'nav.watch', hash: '#watch' },
  { key: 'nav.results', hash: '#results' },
  { key: 'nav.ultima', hash: '#ultima' },
  { key: 'nav.contact', hash: '#contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const lenisRef = useLenisRef();
  const location = useLocation();
  const navigate = useNavigate();
  const { lang, t, toggleLang } = useLanguage();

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
            aria-label={t('nav.aria')}
          >
            {SECTION_LINKS.map((link) => (
              <a
                key={link.hash}
                href={`/${link.hash}`}
                onClick={(e) => handleAnchorClick(e, link.hash)}
              >
                {t(link.key)}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="lang-btn"
              type="button"
              onClick={toggleLang}
              aria-label={t('lang.switch')}
              lang={lang === 'ar' ? 'en' : 'ar'}
            >
              {t('lang.button')}
            </button>
            <button
              className="mobile-menu-toggle"
              type="button"
              aria-label={t('nav.menu')}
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