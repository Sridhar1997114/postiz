import { parse } from 'tldts';

export function getCookieUrlFromDomain(domain: string) {
  const url = parse(domain);
  if (!url.hostname) return undefined;

  // For vercel.app deployments or other public suffix subdomains where setting a cookie on the parsed domain
  // (e.g., .vercel.app) is blocked by browser security, use the hostname instead.
  if (url.hostname.endsWith('.vercel.app')) {
    return '.' + url.hostname;
  }

  return url.domain! ? '.' + url.domain! : url.hostname!;
}
