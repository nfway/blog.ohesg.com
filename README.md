# blog.ohesg.com

ohESG 博客源站，采用 Astro 7 纯静态构建与「墨笺」双栏编辑风主题，正式挂在 `https://ohesg.com/blog/` 下。

---


## 一、日常写作与预览命令

- **新建一篇短记（默认分类 `notes`）**：
  - `npm run new -- "今天遇到的一个评级误区" --slug rating-myth`
- **新建一篇长文（分类 `essays`）**：
  - `npm run new -- "为什么做了100页报告评级还是没动" -c essays --slug msci-report-gap`
  - 加 `--draft` 参数可先存为草稿，不会随站发布。
- **启动开发热更新预览（写稿边看效果）**：
  - `npm run dev` → 浏览器打开 `http://localhost:4321/blog/`
- **本地正式构建与静态产物预览**：
  - `npm run build`（生成到 `dist/`，实测仅数秒）
  - `npx astro preview --host 127.0.0.1 --port 4321`（关闭预览执行 `npx astro preview stop`）

---

## 二、分类（Category）怎么修改或增删

分类 URL 统一为 `/blog/category/<slug>/`。如需改名、调整顺序或增删分类，需同步修改以下三处（保持英文 `slug` 一致）：

1. **`src/lib/site.ts`**：更新 `CATEGORIES` 对象（`label` 全称、`short` 移动端/归档短名、`desc` 分类页说明）和 `CATEGORY_ORDER` 显示顺序。
2. **`src/content.config.ts`**：更新 `category: z.enum([...])` 中的枚举值清单，否则构建校验会拦截新分类。
3. **`scripts/new-post.mjs`**：更新顶部 `VALID_CATEGORIES` 集合，使脚手架命令支持新分类。

---

## 三、主题配色、字体与版式修改（`src/styles/global.css`）

本站使用浅色「宣纸白」与深色「夜读墨」双主题，核心 Token 全部定义在 **`src/styles/global.css`** 顶部：

- **浅色模式变量（`:root, [data-theme='light']`）**：
  - `--bg`：主背景纸色（`#f9f9f6`）
  - `--surface`：辅助底色，如引用块、延伸阅读、切换按钮（`#f0f1ec`）
  - `--border` / `--border-strong`：分割线与头像描边
  - `--ink` / `--ink-secondary`：主正文墨色与次级日期/简介灰绿色
  - `--accent` / `--accent-hover` / `--accent-soft`：ohESG 主品牌深松绿（`#136c39`）
  - `--seal`：朱砂红（`#b5452a`），用于左侧激活竖线与「短记」左边框
- **深色模式变量（`[data-theme='dark']`）**：
  - 修改对应暗色背景与提亮后的品牌绿、朱砂红即可；默认深浅色逻辑在 `src/layouts/BaseLayout.astro` 顶部内联脚本里（优先读 `localStorage['ohesg-blog-theme']`，否则跟随系统）。
- **栏宽与排版**：
  - `--sidebar-width`：桌面端左侧栏宽度（默认 `224px`）
  - `--content-width`：右侧文章阅读列宽度（默认 `680px`）
  - `--font-serif` / `--font-sans` / `--font-mono`：标题衬线体、正文字体、等宽时间/代码字体
- **关于在线衬线字体**：
  - `src/layouts/BaseLayout.astro` 的 `<head>` 异步引入了 Google Fonts `Noto Serif SC`（字重 `500;700`）；如果你希望完全离线零外链，直接删掉这三行 `<link>`，系统会自动回退到 Mac/Linux/Windows 本地宋体（`Songti SC` / `STSong`）。

---

## 四、页面与组件文件地图（改哪一块就找哪个文件）

- **全局壳子、Head SEO、JSON-LD 与统计**：`src/layouts/BaseLayout.astro`
- **左侧栏、作者头像印章、栏目导航、文章页目录与移动端顶栏**：`src/components/Sidebar.astro`
- **首页（文章流 + 顶部轻量标题）**：`src/pages/index.astro`
- **文章列表中单条展示（含 `notes` 短记与长文的差异化样式）**：`src/components/PostItem.astro`
- **文章正文详情页（面包屑、目录传递、延伸参考、上下篇）**：`src/pages/[slug].astro`
- **页脚链接**：`src/components/Footer.astro`
- **分类列表页（`/blog/category/<slug>/`）**：`src/pages/category/[category].astro`（空分类会自动输出 `noindex`）
- **标签列表页（`/blog/tag/<tag>/`）**：`src/pages/tag/[tag].astro`（少于 2 篇文章自动输出 `noindex`，避免薄内容拉低收录）
- **全部归档页（`/blog/archive/`）**：`src/pages/archive.astro`
- **404 错误页（自带 `noindex`）**：`src/pages/404.astro`
- **单文件站点地图（`/blog/sitemap.xml`）**：`src/pages/sitemap.xml.ts`（自动剔除草稿与 `noindex` 文章）
- **RSS 订阅源（`/blog/rss.xml`）**：`src/pages/rss.xml.ts`（输出最近 30 篇）
- **主站首页联动 JSON 接口（`/blog/feed/latest.json`）**：`src/pages/feed/latest.json.ts`（输出最近 6 篇可收录文章）
- **路径与 Markdown 摘要工具**：`src/lib/url.ts`、`src/lib/posts.ts`
- **Open Graph 分享图（`/blog/og/*.jpg`）**：`src/lib/og.ts` 负责版式与几何母题，`src/pages/og/default.jpg.ts` 输出默认图，`src/pages/og/[slug].jpg.ts` 按文章标题/分类/日期/标签输出 1200×630 JPEG（构建时由 `sharp` 栅格化）

---

## 五、文章目录与 Frontmatter 写法

文章统一放在 **`src/content/posts/`**，推荐以 `YYYY-MM-DD-english-slug.md` 命名。系统会自动剥离文件名前面的 `YYYY-MM-DD-`，生成简洁稳定的线上地址 `https://ohesg.com/blog/english-slug/`。

- **必填字段**：
  - `title`：文章标题
  - `date`：发布日期，格式 `YYYY-MM-DD`；同一天有多篇时建议写成 `YYYY-MM-DDTHH:mm:ss+08:00`，否则排序会退化为文件名顺序
  - `category`：所属分类，只有 `notes`（短记）和 `essays`（长文）两种（默认 `notes`）
- **可选字段**：
  - `updated`：修订日期（`YYYY-MM-DD`），会同步写入页面元信息、`sitemap.xml` 的 `<lastmod>` 与 `BlogPosting` JSON-LD
  - `summary`：自定义摘要（兼作页面 `<meta name="description">`）；不填时自动抽取正文文本（短记取前 240 字，其余取前 150 字）
  - `tags`：字符串数组，如 `["MSCI", "ESG评级"]`
  - `draft`：布尔值，设为 `true` 时不打包发布
  - `noindex`：布尔值，极短随想可设为 `true`，文章仍保留在博客列表与 RSS 中，但会自动排除出 `sitemap.xml` 与搜索引擎索引
  - `related`：文末延伸参考数组，格式为 `[{ title: "页面名称", url: "https://ohesg.com/..." }]`

---
