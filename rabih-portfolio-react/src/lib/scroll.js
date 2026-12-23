export function scrollToHash(hash, lenis) {
  const el = document.querySelector(hash);
  if (!el) return false;
  if (lenis) {
    lenis.resize(); // after a page change it still remembers the old page height
    lenis.scrollTo(el, { duration: 1.2 });
  } else el.scrollIntoView({ behavior: 'smooth' });
  return true;
}