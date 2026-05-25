import { generateSemtSitemap } from '@/lib/sitemapGenerators';

export async function GET(request, { params }) {
  const p = await params;
  const id = parseInt(p.id, 10);
  const xml = generateSemtSitemap(id);
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
