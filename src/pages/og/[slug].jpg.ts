import type { APIRoute, GetStaticPaths } from 'astro';
import sharp from 'sharp';
import { renderPostOgSvg } from '../../lib/og';
import { formatDate, getPublishedPosts, postSlug } from '../../lib/posts';
import type { PostCategory } from '../../lib/site';

interface Props {
  title: string;
  category: PostCategory;
  date: string;
  tags: string[];
  slug: string;
}

export const getStaticPaths = (async () => {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({
    params: { slug: postSlug(post) },
    props: {
      title: post.data.title,
      category: post.data.category,
      date: formatDate(post.data.date),
      tags: post.data.tags,
      slug: postSlug(post),
    } satisfies Props,
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { title, category, date, tags, slug } = props as Props;
  const svg = renderPostOgSvg({ title, category, date, tags, seed: slug });
  const jpeg = await sharp(new TextEncoder().encode(svg)).jpeg({ quality: 86 }).toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
