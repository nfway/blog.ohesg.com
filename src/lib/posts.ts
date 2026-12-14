import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogPost = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/**
 * 源文件名推荐以 YYYY-MM-DD-slug.md 存放，对外 URL 去掉日期前缀以保持稳定和简洁。
 */
export function postSlug(post: BlogPost): string {
  return post.id.replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function stripMarkdown(raw = ''): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^[>\-*+]\s+/gm, '')
    .replace(/[*_~]+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getExcerpt(post: BlogPost, maxLen = 140): string {
  if (post.data.summary?.trim()) return post.data.summary.trim();
  const plain = stripMarkdown(post.body ?? '');
  if (plain.length <= maxLen) return plain;
  return `${plain.slice(0, maxLen).trimEnd()}…`;
}

export function estimateReadingMinutes(body = ''): number {
  const text = stripMarkdown(body);
  const cjkCount = (text.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const wordCount = text
    .replace(/[\u4e00-\u9fff]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const effectiveChars = cjkCount + wordCount * 2;
  return Math.max(1, Math.round(effectiveChars / 400));
}
