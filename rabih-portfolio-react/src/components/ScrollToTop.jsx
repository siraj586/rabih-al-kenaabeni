import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLenisRef } from '../contexts/LenisContext';
import { scrollToHash } from '../lib/scroll';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenisRef = useLenisRef();

  useEffect(() => {
    if (hash) {
      const id = window.setTimeout(() => {
        scrollToHash(hash, lenisRef.current);
      }, 50);
      return () => window.clearTimeout(id);
    }
    const lenis = lenisRef.current;
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
  }, [pathname, hash, lenisRef]);

  return null;
}