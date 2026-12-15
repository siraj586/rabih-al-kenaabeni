// A link is a "placeholder" until the real URL is filled in (empty or '#').
export const isPlaceholder = (href) => !href || href === '#';

// Props for <a>: placeholders do nothing, real links open in a new tab.
export function linkProps(href) {
  if (isPlaceholder(href)) {
    return { href: '#', onClick: (e) => e.preventDefault() };
  }
  return { href, target: '_blank', rel: 'noopener noreferrer' };
}
