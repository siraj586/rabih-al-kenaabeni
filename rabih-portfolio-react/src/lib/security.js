const ALLOWED_ULTIMA_HOSTS = new Set([
  'ultimamarkets.com',
  'www.ultimamarkets.com'
]);

export function isSafeExternalUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return false;
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_ULTIMA_HOSTS.has(parsed.hostname);
  } catch {
    return false;
  }
}

export function safeRedirect(url) {
  if (!isSafeExternalUrl(url)) {
    console.warn('Blocked unsafe external redirect:', url);
    return false;
  }
  window.location.href = url;
  return true;
}