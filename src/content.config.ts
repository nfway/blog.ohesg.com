import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.enum(['notes', 'essays']).default('notes'),
    summary: z.string().optional(),
    // 标签会直接成为 /tag/<tag>/ 的路径：含 "/" 会生成嵌套目录，而站内链接按 %2F 编码 → 404
    tags: z
      .array(z.string().regex(/^[^/]+$/, '标签不能包含 "/"'))
      .default([]),
    draft: z.boolean().default(false),
    noindex: z.boolean().default(false),
    related: z
      .array(
        z.object({
          title: z.string(),
          url: z.string(),
        }),
      )
      .default([]),
  }),
});

export const collections = {
  posts: postsCollection,
};
