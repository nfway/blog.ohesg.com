#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const VALID_CATEGORIES = new Set(['notes', 'essays']);

function printHelp() {
  console.log(`用法:
  npm run new -- "文章标题" [--category notes|essays] [--slug english-slug] [--draft]

示例:
  npm run new -- "为什么做了100页报告MSCI还是没涨分" -c essays --slug msci-report-gap
  npm run new -- "今天看的一份供应链问卷槽点"
`);
}

function parseArgs(argv) {
  const args = { title: '', category: 'notes', slug: '', draft: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '--help' || token === '-h') {
      args.help = true;
    } else if (token === '--draft') {
      args.draft = true;
    } else if ((token === '--category' || token === '-c') && argv[i + 1]) {
      args.category = argv[++i];
    } else if (token === '--slug' && argv[i + 1]) {
      args.slug = argv[++i];
    } else if (!token.startsWith('-') && !args.title) {
      args.title = token;
    }
  }
  return args;
}

function normalizeSlug(input, fallbackDate) {
  const cleaned = input
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  if (cleaned) return cleaned;
  const stamp = new Date().toTimeString().slice(0, 5).replace(':', '');
  return `post-${fallbackDate}-${stamp}`;
}

const args = parseArgs(process.argv.slice(2));
if (args.help || !args.title) {
  printHelp();
  process.exit(args.help ? 0 : 1);
}

if (!VALID_CATEGORIES.has(args.category)) {
  console.error(`不支持的 category: ${args.category}，可选值: ${[...VALID_CATEGORIES].join(', ')}`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const slug = normalizeSlug(args.slug || args.title, today.replace(/-/g, ''));
const fileName = `${today}-${slug}.md`;
const postsDir = path.resolve(process.cwd(), 'src/content/posts');
const outPath = path.join(postsDir, fileName);

if (fs.existsSync(outPath)) {
  console.error(`文件已存在: ${outPath}`);
  process.exit(1);
}

fs.mkdirSync(postsDir, { recursive: true });
const escapedTitle = args.title.replace(/"/g, '\\"');
const content = `---
title: "${escapedTitle}"
date: ${today}
category: ${args.category}
draft: ${args.draft ? 'true' : 'false'}
tags: []
---

在这里开始写。
`;

fs.writeFileSync(outPath, content, 'utf8');
console.log(`已创建文章: ${outPath}`);
console.log(`发布后 URL: https://ohesg.com/blog/${slug}/`);
