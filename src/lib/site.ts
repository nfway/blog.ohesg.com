// 全站核心参数统一维护在这里。修改后运行 npm run build 即可生效。

export const SITE_ORIGIN = 'https://ohesg.com';
export const BASE_PATH = '/blog';

export const SITE_TITLE = 'ohESG博客';
export const SITE_SHORT_TITLE = 'blog';
export const SITE_TAGLINE = '当你们谈论ESG时，我在谈论什么';
export const SITE_DESCRIPTION =
  'Blog by ohesg. Build first. Clarity follows.';

export const AUTHOR = {
  id: 'https://cv.ohesg.com/#person',
  name: 'Sanfeng',
  penName: 'Sanfeng',
  jobTitle: '资深可持续发展顾问',
  location: '成都',
  avatar: 'https://cv.ohesg.com/_content/avator.jpg',
  bio: '常驻成都，做企业可持续发展与 ESG 咨询近十年。公众号：出海ESG指南（oohesg）',
  wechat: '出海ESG指南（oohesg）',
  url: 'https://cv.ohesg.com/',
  sameAs: [
    'https://ohesg.com/service/#person',
    'https://3feng.im/',
  ],
};

export const PUBLISHER = {
  id: 'https://ohesg.com/#organization',
  name: 'ohESG',
  url: 'https://ohesg.com/',
};

export const ANALYTICS = {
  ga4Id: 'G-2F0JESN87X',
  umamiWebsiteId: '288fc024-4f9d-4ba8-bd5d-f06191fd34d5',
};

// 分类字典（同步调整 src/content.config.ts 的 category 枚举与 scripts/new-post.mjs）
export const CATEGORIES = {
  notes: {
    label: '短记',
    short: '短记',
    desc: '几百字的随想、现场片段与即时记录。',
  },
  essays: {
    label: '长文',
    short: '长文',
    desc: '完整成篇的分析、复盘与读书笔记。',
  },
} as const;

export type PostCategory = keyof typeof CATEGORIES;
export const CATEGORY_ORDER: PostCategory[] = ['notes', 'essays'];

// 侧边栏与移动端次级导航链接（站内路径会自动经 u() 带上 /blog/ 前缀）
export const NAV_LINKS: ReadonlyArray<{ label: string; href: string; nofollow?: boolean }> = [
  { label: '归档', href: '/archive/' },
  { label: '标签', href: '/tag/', nofollow: true },
  { label: 'RSS', href: '/rss.xml' },
  { label: '服务与合作', href: 'https://ohesg.com/service/' },
];
