import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLenisRef } from '../contexts/LenisContext';
import { scrollToHash } from '../lib/scroll';

// Returns a click handler for links like "/#contact".
// On the home page it scrolls smoothly; from another page it goes home first.
export function useSectionNav() {
  const lenisRef = useLenisRef();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return useCallback((e, hash) => {
    e.preventDefault();
    if (pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    if (scrollToHash(hash, lenisRef.current)) {
      window.history.replaceState(null, '', hash);
    }
  }, [pathname, navigate, lenisRef]);
}
