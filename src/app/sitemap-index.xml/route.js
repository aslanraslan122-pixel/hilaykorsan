import { generateSitemapIndex } from '@/lib/sitemapGenerators';

export async function GET() {
  const xml = generateSitemapIndex();
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
