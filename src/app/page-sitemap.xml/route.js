import { generatePageSitemap } from '@/lib/sitemapGenerators';

export async function GET() {
  const xml = generatePageSitemap();
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
