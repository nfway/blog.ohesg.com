import type { APIRoute } from 'astro';
import { formatDate, getPublishedPosts, postSlug } from '../lib/posts';
import { CATEGORIES, CATEGORY_ORDER } from '../lib/site';
import { absUrl } from '../lib/url';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const posts = await getPublishedPosts();
  const indexablePosts = posts.filter((p) => !p.data.noindex);
  const latestDate =
    indexablePosts.length > 0
      ? formatDate(indexablePosts[0].data.updated ?? indexablePosts[0].data.date)
      : new Date().toISOString().slice(0, 10);

  const entries: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [
    { loc: absUrl('/'), lastmod: latestDate, changefreq: 'weekly', priority: '1.0' },
    { loc: absUrl('/archive/'), lastmod: latestDate, changefreq: 'weekly', priority: '0.6' },
  ];

  for (const category of CATEGORY_ORDER) {
    const catPosts = indexablePosts.filter((p) => p.data.category === category);
    if (catPosts.length > 0 && CATEGORIES[category]) {
      entries.push({
        loc: absUrl(`/category/${category}/`),
        lastmod: formatDate(catPosts[0].data.updated ?? catPosts[0].data.date),
        changefreq: 'weekly',
        priority: '0.6',
      });
    }
  }

  for (const post of indexablePosts) {
    entries.push({
      loc: absUrl(`/${postSlug(post)}/`),
      lastmod: formatDate(post.data.updated ?? post.data.date),
      changefreq: 'monthly',
      priority: post.data.category === 'essays' ? '0.8' : '0.7',
    });
  }

  const body = entries
    .map(
      (e) =>
        `  <url>\n` +
        `    <loc>${esc(e.loc)}</loc>\n` +
        `    <lastmod>${e.lastmod}</lastmod>\n` +
        `    <changefreq>${e.changefreq}</changefreq>\n` +
        `    <priority>${e.priority}</priority>\n` +
        `  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
