import { semtSlugs } from '@/lib/semtData';
import { taksiSlugs } from '@/lib/taksiData';

const BASE = 'https://hilaykorsan.com.tr';

// İstanbul ilçeleri
export const districtSlugs = [
  "kadikoy","besiktas","uskudar","fatih","beyoglu","sisli","bakirkoy","atasehir",
  "maltepe","umraniye","pendik","kartal","tuzla","beykoz","sariyer","bahcelievler",
  "bagcilar","avcilar","esenyurt","beylikduzu","basaksehir","kucukcekmece",
  "zeytinburnu","eyupsultan","kagithane","sultanbeyli","sancaktepe","cekmekoy",
  "sultangazi","gaziosmanpasa","gungoren","esenler","bayrampasa","buyukcekmece",
  "arnavutkoy","catalca","silivri","sile","adalar"
];

// Ana sayfalar
const mainPages = ['/', '/hizmetler', '/hakkimizda', '/iletisim', '/fiyatlar'];

// Sitemap Index (ana sitemap.xml) - tüm alt sitemapları listeler
export function generateSitemapIndex() {
  const now = new Date().toISOString();
  const sitemaps = [
    { loc: `${BASE}/page-sitemap.xml`, lastmod: now },
    { loc: `${BASE}/istanbul-sitemap.xml`, lastmod: now },
  ];
  
  // semt-sitemap parçalı (her biri 1000 URL)
  const semtChunks = Math.ceil(semtSlugs.length / 1000);
  for (let i = 1; i <= semtChunks; i++) {
    sitemaps.push({ loc: `${BASE}/semt-sitemap${i}.xml`, lastmod: now });
  }

  // taksi-sitemap parçalı (her biri 1000 URL)
  const taksiChunks = Math.ceil(taksiSlugs.length / 1000);
  for (let i = 1; i <= taksiChunks; i++) {
    sitemaps.push({ loc: `${BASE}/taksi-sitemap${i}.xml`, lastmod: now });
  }

  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const sm of sitemaps) {
    xml += `  <sitemap>\n    <loc>${sm.loc}</loc>\n    <lastmod>${sm.lastmod}</lastmod>\n  </sitemap>\n`;
  }
  xml += '</sitemapindex>';
  return xml;
}

// page-sitemap.xml
export function generatePageSitemap() {
  const now = new Date().toISOString();
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const p of mainPages) {
    xml += `  <url>\n    <loc>${BASE}${p}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${p === '/' ? '1.0' : '0.8'}</priority>\n  </url>\n`;
  }
  xml += '</urlset>';
  return xml;
}

// istanbul-sitemap.xml (39 ilçe)
export function generateIstanbulSitemap() {
  const now = new Date().toISOString();
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const d of districtSlugs) {
    xml += `  <url>\n    <loc>${BASE}/istanbul/${d}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  }
  xml += '</urlset>';
  return xml;
}

// semt-sitemap parçalı (her chunk 1000 URL)
export function generateSemtSitemap(chunkIndex) {
  const now = new Date().toISOString();
  const start = (chunkIndex - 1) * 1000;
  const chunk = semtSlugs.slice(start, start + 1000);
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const s of chunk) {
    xml += `  <url>\n    <loc>${BASE}/semt/${s}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
  }
  xml += '</urlset>';
  return xml;
}

// taksi-sitemap parçalı (her chunk 1000 URL)
export function generateTaksiSitemapChunk(chunkIndex) {
  const now = new Date().toISOString();
  const start = (chunkIndex - 1) * 1000;
  const chunk = taksiSlugs.slice(start, start + 1000);
  let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
  xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';
  for (const s of chunk) {
    xml += `  <url>\n    <loc>${BASE}/taksi/${s}</loc>\n    <lastmod>${now}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
  }
  xml += '</urlset>';
  return xml;
}
