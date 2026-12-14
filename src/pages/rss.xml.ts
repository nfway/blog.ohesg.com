import type { APIRoute } from 'astro';
import { getExcerpt, getPublishedPosts, postSlug } from '../lib/posts';
import { CATEGORIES, SITE_DESCRIPTION, SITE_TITLE } from '../lib/site';
import { absUrl } from '../lib/url';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).slice(0, 30);
  // 旧文被更新后 lastBuildDate 要跟着变，不能只看最新一篇
  const latest = posts.map((p) => (p.data.updated ?? p.data.date).getTime());
  const lastBuildDate = new Date(
    latest.length > 0 ? Math.max(...latest) : Date.now(),
  ).toUTCString();

  const items = posts
    .map((post) => {
      const link = absUrl(`/${postSlug(post)}/`);
      const desc = getExcerpt(post, 240);
      return (
        `    <item>\n` +
        `      <title>${esc(post.data.title)}</title>\n` +
        `      <link>${esc(link)}</link>\n` +
        `      <guid isPermaLink="true">${esc(link)}</guid>\n` +
        `      <pubDate>${post.data.date.toUTCString()}</pubDate>\n` +
        `      <category>${esc(CATEGORIES[post.data.category].label)}</category>\n` +
        `      <description>${esc(desc)}</description>\n` +
        `    </item>`
      );
    })
    .join('\n');

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">\n` +
    `  <channel>\n` +
    `    <title>${esc(SITE_TITLE)}</title>\n` +
    `    <link>${esc(absUrl('/'))}</link>\n` +
    `    <description>${esc(SITE_DESCRIPTION)}</description>\n` +
    `    <language>zh-CN</language>\n` +
    `    <lastBuildDate>${lastBuildDate}</lastBuildDate>\n` +
    `    <atom:link href="${esc(absUrl('/rss.xml'))}" rel="self" type="application/rss+xml" />\n` +
    `${items}\n` +
    `  </channel>\n` +
    `</rss>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
};
