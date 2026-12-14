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

/**
 * 文章日期一律按北京时间（UTC+8）展示。
 * 之前用 toISOString()（UTC），北京时间 00:00–07:59 发布的文章会显示成前一天。
 */
const BLOG_TIME_ZONE = 'Asia/Shanghai';
const dateParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: BLOG_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
});

function getDatePart(date: Date, type: 'year' | 'month' | 'day'): string {
  return dateParts.formatToParts(date).find((part) => part.type === type)?.value ?? '';
}

export function formatDate(date: Date): string {
  return `${getDatePart(date, 'year')}-${getDatePart(date, 'month')}-${getDatePart(date, 'day')}`;
}

/** 归档页按年份分组用，必须与 formatDate 同一时区，否则跨年边界会和显示日期对不上。 */
export function getYear(date: Date): number {
  return Number(getDatePart(date, 'year'));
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
