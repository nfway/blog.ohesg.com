import type { APIRoute } from 'astro';
import { formatDate, getExcerpt, getPublishedPosts, postSlug } from '../../lib/posts';
import { CATEGORIES } from '../../lib/site';
import { absUrl } from '../../lib/url';

export const GET: APIRoute = async () => {
  const posts = (await getPublishedPosts()).filter((p) => !p.data.noindex).slice(0, 6);
  const payload = {
    generatedAt: new Date().toISOString(),
    site: absUrl('/'),
    items: posts.map((post) => ({
      title: post.data.title,
      url: absUrl(`/${postSlug(post)}/`),
      date: formatDate(post.data.date),
      category: post.data.category,
      categoryLabel: CATEGORIES[post.data.category].label,
      summary: getExcerpt(post, 120),
    })),
  };

  return new Response(`${JSON.stringify(payload, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
