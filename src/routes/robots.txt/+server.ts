import { absUrl } from '#lib/seo.ts';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
	return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${absUrl('/')}sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain' } });
}
