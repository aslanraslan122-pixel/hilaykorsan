import { generateIstanbulSitemap } from '@/lib/sitemapGenerators';

export async function GET() {
  const xml = generateIstanbulSitemap();
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
