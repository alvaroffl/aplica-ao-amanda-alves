// Gera dist/_headers (Cloudflare Pages) com CSP apontando para o Supabase do ambiente,
// e o sitemap.xml do site (páginas públicas) a partir de VITE_SITE_URL.
import fs from 'node:fs';
import path from 'node:path';

const supabase = (process.env.VITE_SUPABASE_URL || 'http://127.0.0.1:54321').replace(/\/$/, '');
const ws = supabase.replace(/^http/, 'ws');
const csp = [
  "default-src 'self'",
  "script-src 'self' https://challenges.cloudflare.com",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabase}`,
  "font-src 'self' data:",
  `connect-src 'self' ${supabase} ${ws}`,
  'frame-src https://challenges.cloudflare.com',
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
].join('; ');

const headers = `/*
  Content-Security-Policy: ${csp}
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`;

const dist = path.resolve(import.meta.dirname, '..', 'dist');
fs.writeFileSync(path.join(dist, '_headers'), headers);
fs.writeFileSync(path.join(dist, '_redirects'), '/*  /index.html  200\n');

// Páginas públicas do site (mesmas rotas de src/app/router.tsx)
const SITE_PAGES = [
  '/',
  '/a-clinica',
  '/procedimentos',
  '/o-espaco',
  '/contato',
  '/agendar',
  '/privacidade',
];
const siteUrl = (process.env.VITE_SITE_URL || '').replace(/\/$/, '');
if (siteUrl) {
  const urls = SITE_PAGES.map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`).join('\n');
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  fs.appendFileSync(path.join(dist, 'robots.txt'), `\nSitemap: ${siteUrl}/sitemap.xml\n`);
}
console.log(`dist/_headers e dist/_redirects gerados${siteUrl ? ' (+ sitemap.xml)' : ''}`);
