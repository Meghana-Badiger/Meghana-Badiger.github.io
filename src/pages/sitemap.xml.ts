/** Simple sitemap for every page on the site. */
import { SITE } from '../config';
import { PROJECTS } from '../data/projects';

export function GET() {
  const paths = ['/', '/work/', '/skills/', '/pipeline/', '/about/', '/contact/', ...PROJECTS.filter((p) => p.page).map((p) => `/work/${p.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${new URL(p, SITE.url)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
