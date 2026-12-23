import type { APIRoute } from 'astro';
import { getPostSlug, getPublishedPosts } from '../lib/blog';

export const prerender = true;

interface SitemapImage {
  loc: string;
  title?: string;
}

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq?: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority?: string;
  images?: SitemapImage[];
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const siteOrigin = (site ?? new URL('https://www.pepafuentestarotyreiki.com')).toString().replace(/\/$/, '');
  const posts = await getPublishedPosts();

  const BASE_SITE_LASTMOD = '2026-12-23';
  const latestPostDate =
    posts
      .map((p) => (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10))
      .sort()
      .at(-1) ?? BASE_SITE_LASTMOD;
  const homeLastmod = latestPostDate > BASE_SITE_LASTMOD ? latestPostDate : BASE_SITE_LASTMOD;

  const urls: SitemapEntry[] = [
    {
      loc: `${siteOrigin}/`,
      lastmod: homeLastmod,
      changefreq: 'weekly',
      priority: '1.0',
      images: [
        {
          loc: `${siteOrigin}/images/pepa-fuentes-sobre-mi.webp`,
          title: 'Pepa Fuentes · Tarot y Reiki en Alhaurín de la Torre (Málaga)',
        },
        {
          loc: `${siteOrigin}/images/logo-pepa-fuentes.webp`,
          title: 'Logo de Pepa Fuentes · Tarot y Reiki',
        },
      ],
    },
    {
      loc: `${siteOrigin}/blog`,
      lastmod: homeLastmod,
      changefreq: 'weekly',
      priority: '0.8',
    },
    ...posts.map((post): SitemapEntry => {
      const slug = getPostSlug(post);
      const postLastmod = (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10);
      return {
        loc: `${siteOrigin}/blog/${slug}`,
        lastmod: postLastmod > BASE_SITE_LASTMOD ? postLastmod : BASE_SITE_LASTMOD,
        changefreq: 'monthly',
        priority: '0.7',
        images: post.data.image
          ? [
              {
                loc: `${siteOrigin}${post.data.image}`,
                title: post.data.title,
              },
            ]
          : undefined,
      };
    }),
    {
      loc: `${siteOrigin}/aviso-legal`,
      lastmod: '2026-12-18',
      changefreq: 'yearly',
      priority: '0.3',
    },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map((u) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(u.loc)}</loc>`,
      `    <lastmod>${escapeXml(u.lastmod)}</lastmod>`,
    ];
    if (u.changefreq) lines.push(`    <changefreq>${u.changefreq}</changefreq>`);
    if (u.priority) lines.push(`    <priority>${u.priority}</priority>`);
    if (u.images?.length) {
      for (const img of u.images) {
        lines.push('    <image:image>');
        lines.push(`      <image:loc>${escapeXml(img.loc)}</image:loc>`);
        if (img.title) lines.push(`      <image:title>${escapeXml(img.title)}</image:title>`);
        lines.push('    <image:image>'.replace('<image:image>', '</image:image>'));
      }
    }
    lines.push('  </url>');
    return lines.join('\n');
  })
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, must-revalidate',
    },
  });
};
