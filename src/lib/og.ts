import {
  AUTHOR,
  CATEGORIES,
  SITE_TAGLINE,
  SITE_TITLE,
  type PostCategory,
} from './site';

export const OG_WIDTH = 1200;
export const OG_HEIGHT = 630;

const PAPER = '#f7f6f1';
const SURFACE = '#f0f1ec';
const INK = '#141917';
const INK_MUTED = '#5d6862';
const ACCENT = '#136c39';
const SEAL = '#b5452a';
const HAIRLINE = '#d7dad1';
const BORDER = '#e1e3dc';

const SERIF = `"Noto Serif SC","Noto Serif CJK SC","Songti SC","Source Han Serif SC",Georgia,serif`;
const SANS = `"Noto Sans SC","Noto Sans CJK SC","PingFang SC","Microsoft YaHei",sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,Menlo,monospace`;

function esc(value: string): string {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => {
    switch (ch) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&apos;';
    }
  });
}

function charUnits(ch: string): number {
  if (/[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef]/.test(ch)) return 1;
  if (ch === ' ') return 0.32;
  if (/[A-Z0-9]/.test(ch)) return 0.72;
  if (/[a-z]/.test(ch)) return 0.58;
  return 0.5;
}

function textUnits(text: string): number {
  let total = 0;
  for (const ch of Array.from(text)) total += charUnits(ch);
  return total;
}

function tokenize(text: string): string[] {
  // SAFETY: Intl.Segmenter is available in the Node 18+ runtime that builds and serves this site;
  // the cast keeps the source compatible with TypeScript lib targets that predate Segmenter types.
  const Segmenter = (
    Intl as unknown as {
      Segmenter?: new (
        locale: string,
        options: { granularity: 'word' },
      ) => { segment(input: string): Iterable<{ segment: string }> };
    }
  ).Segmenter;
  if (!Segmenter) return Array.from(text);
  const segmenter = new Segmenter('zh', { granularity: 'word' });
  return Array.from(segmenter.segment(text), (item) => item.segment);
}

const CLOSING_PUNCT = /^[，。？！：；、）】》」』,.?!:;)\]}…]/;
const OPENING_PUNCT = /[（【《「『(\[{]$/;

function wrapText(text: string, maxUnits: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split('\n')) {
    const tokens = tokenize(paragraph);
    let lineTokens: string[] = [];
    let width = 0;
    const pushLine = (tokensToPush: string[]) => {
      const line = tokensToPush.join('').trimEnd();
      if (line.trim()) lines.push(line);
    };

    for (const token of tokens) {
      const w = textUnits(token);
      if (width + w <= maxUnits || lineTokens.length === 0) {
        lineTokens.push(token);
        width += w;
        continue;
      }

      if (CLOSING_PUNCT.test(token)) {
        // Keep closing punctuation with the previous word instead of starting a line with it.
        const carry: string[] = [];
        while (lineTokens.length > 0 && /^\s+$/.test(lineTokens[lineTokens.length - 1])) {
          carry.unshift(lineTokens.pop() as string);
        }
        if (lineTokens.length > 0) {
          carry.unshift(lineTokens.pop() as string);
        }
        pushLine(lineTokens);
        lineTokens = [...carry, token];
        width = textUnits(lineTokens.join(''));
        continue;
      }

      let carry = '';
      if (OPENING_PUNCT.test(lineTokens.join(''))) {
        carry = lineTokens.pop() ?? '';
      }
      pushLine(lineTokens);
      lineTokens = carry ? [carry, token.replace(/^\s+/, '')] : [token.replace(/^\s+/, '')];
      width = textUnits(lineTokens.join(''));
    }
    pushLine(lineTokens);
  }
  return lines;
}

function fitLines(text: string, maxUnits: number, maxLines: number): string[] {
  const lines = wrapText(text, maxUnits);
  if (lines.length <= maxLines) return lines;
  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last.length > 1 && textUnits(`${last}…`) > maxUnits) {
    last = last.slice(0, -1);
  }
  kept[maxLines - 1] = `${last.trimEnd()}…`;
  return kept;
}

const TITLE_WIDTH = 790;
const TITLE_FONT_CANDIDATES = [80, 76, 72, 68, 64, 62, 60, 58, 56, 54, 52, 50, 48, 46];
const BAD_LINE_END = /[从的与和在对于为把被将让给向以及或而但却就都也很更最不没]$/;

function layoutTitle(text: string): { fontSize: number; lines: string[] } {
  let best: { fontSize: number; lines: string[] } = {
    fontSize: 46,
    lines: fitLines(text, TITLE_WIDTH / 46, 3),
  };
  let bestScore = -Infinity;

  for (const fontSize of TITLE_FONT_CANDIDATES) {
    const maxUnits = (TITLE_WIDTH * 0.99) / fontSize;
    const rawLines = wrapText(text, maxUnits);
    const overflow = rawLines.length > 3;
    const lines = overflow ? fitLines(text, maxUnits, 3) : rawLines;

    let score = fontSize;
    if (overflow) score -= 500;
    if (lines.length === 3) score -= 80;
    const last = lines[lines.length - 1] ?? '';
    const lastUnits = textUnits(last);
    if (lastUnits <= 1.01) score -= 120;
    else if (lastUnits <= 2.01) score -= 15;
    const prev = lines.length > 1 ? lines[lines.length - 2].trim() : '';
    if (prev && BAD_LINE_END.test(prev)) score -= 60;

    if (score > bestScore) {
      bestScore = score;
      best = { fontSize, lines };
    }
  }
  return best;
}

function truncateText(text: string, maxUnits: number): string {
  if (textUnits(text) <= maxUnits) return text;
  let out = '';
  let width = 0;
  for (const ch of Array.from(text)) {
    const w = charUnits(ch);
    if (width + w > maxUnits - 1) break;
    out += ch;
    width += w;
  }
  return `${out.trimEnd()}…`;
}

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed: number): () => number {
  let a = seed || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function renderMotif(seed: number, color: string): string {
  const x = 900;
  const y = 142;
  const w = 228;
  const h = 348;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const rng = createRng(seed || 1);
  const kind = Math.abs(seed) % 6;

  if (kind === 0) {
    const radii = [28, 56, 84, 112, 140];
    return radii
      .map((r, i) => {
        const stroke = i === 3 ? SEAL : i % 2 === 0 ? color : INK;
        const opacity = i === 3 ? 0.75 : i % 2 === 0 ? 0.6 : 0.18;
        const fill = i === 2 ? color : 'none';
        return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" fill-opacity="${fill === 'none' ? 0 : 0.1}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${i === 0 ? 3 : 2}"/>`;
      })
      .join('');
  }

  if (kind === 1) {
    const cols = 5;
    const rows = 8;
    let out = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = x + 34 + c * 40;
        const py = y + 36 + r * 39;
        const v = rng();
        const radius = 2 + Math.floor(v * 4);
        const fill = v > 0.86 ? SEAL : v > 0.55 ? color : INK;
        const opacity = v > 0.55 ? 0.65 : 0.16;
        out += `<circle cx="${px}" cy="${py}" r="${radius}" fill="${fill}" fill-opacity="${opacity}"/>`;
      }
    }
    return out;
  }

  if (kind === 2) {
    const count = 9;
    const barW = 14;
    const gap = 10;
    const total = count * barW + (count - 1) * gap;
    const startX = x + (w - total) / 2;
    const baseY = y + h - 44;
    let out = '';
    for (let i = 0; i < count; i++) {
      const bh = 34 + Math.floor(rng() * 220);
      const fill = i === 4 ? SEAL : i % 2 === 0 ? color : INK;
      const opacity = i === 4 ? 0.65 : i % 2 === 0 ? 0.55 : 0.14;
      out += `<rect x="${startX + i * (barW + gap)}" y="${baseY - bh}" width="${barW}" height="${bh}" fill="${fill}" fill-opacity="${opacity}"/>`;
    }
    return out;
  }

  if (kind === 3) {
    let out = '';
    for (let i = 0; i < 16; i++) {
      const offset = -h + i * 34;
      const stroke = i % 5 === 0 ? SEAL : i % 2 === 0 ? color : INK;
      const opacity = i % 5 === 0 ? 0.6 : i % 2 === 0 ? 0.35 : 0.12;
      out += `<line x1="${x + offset}" y1="${y + h}" x2="${x + offset + h}" y2="${y}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2"/>`;
    }
    return out;
  }

  if (kind === 4) {
    const radii = [50, 92, 134, 176, 218];
    return radii
      .map((r, i) => {
        const stroke = i === 2 ? SEAL : i % 2 === 0 ? color : INK;
        const opacity = i === 2 ? 0.65 : i % 2 === 0 ? 0.5 : 0.15;
        return `<circle cx="${x}" cy="${y + h}" r="${r}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${i === 0 ? 3 : 2}"/>`;
      })
      .join('');
  }

  const sizes = [196, 148, 100, 52];
  let out = '';
  for (let i = 0; i < sizes.length; i++) {
    const s = sizes[i];
    const fill = i === 1 ? color : 'none';
    const stroke = i === 3 ? SEAL : i % 2 === 0 ? color : INK;
    const opacity = i === 3 ? 0.7 : i % 2 === 0 ? 0.5 : 0.16;
    out += `<rect x="${cx - s / 2}" y="${cy - s / 2}" width="${s}" height="${s}" fill="${fill}" fill-opacity="${fill === 'none' ? 0 : 0.1}" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="2" transform="rotate(${i * 8} ${cx} ${cy})"/>`;
  }
  return out;
}

function shell({
  title,
  topRight,
  subtitle,
  footerLeft,
  tagsLine,
  color,
  seed,
  ariaLabel,
}: {
  title: string;
  topRight: string;
  subtitle?: string;
  footerLeft: string;
  tagsLine?: string;
  color: string;
  seed: number;
  ariaLabel: string;
}): string {
  const { fontSize, lines } = layoutTitle(title);
  const lineHeight = Math.round(fontSize * 1.34);
  const subtitleGap = subtitle ? 54 : 0;
  const blockHeight = lines.length * lineHeight + subtitleGap;
  const blockTop = 310 - blockHeight / 2;
  const firstBaseline = blockTop + fontSize * 0.82;
  const subtitleBaseline = firstBaseline + (lines.length - 1) * lineHeight + 56;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${OG_WIDTH}" height="${OG_HEIGHT}" viewBox="0 0 ${OG_WIDTH} ${OG_HEIGHT}" role="img" aria-label="${esc(ariaLabel)}">
  <defs>
    <clipPath id="panelClip"><rect x="900" y="142" width="228" height="348"/></clipPath>
    <pattern id="paperDots" width="18" height="18" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1" fill="${INK}" fill-opacity="0.045"/>
    </pattern>
  </defs>
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="${PAPER}"/>
  <rect width="${OG_WIDTH}" height="${OG_HEIGHT}" fill="url(#paperDots)"/>
  <rect x="24" y="24" width="1152" height="582" fill="none" stroke="${HAIRLINE}" stroke-width="1.5"/>
  <rect x="24" y="24" width="8" height="582" fill="${color}"/>

  <text x="72" y="86" font-family='${MONO}' font-size="20" letter-spacing="3" fill="${INK_MUTED}">OHESG · BLOG</text>
  <text x="1128" y="86" text-anchor="end" font-family='${SANS}' font-size="20" letter-spacing="1.5" fill="${color}">${esc(topRight)}</text>
  <line x1="72" y1="112" x2="1128" y2="112" stroke="${HAIRLINE}" stroke-width="1.5"/>

  <g font-family='${SERIF}' font-weight="600" fill="${INK}">
    ${lines
      .map(
        (line, i) =>
          `<text x="72" y="${firstBaseline + i * lineHeight}" font-size="${fontSize}" letter-spacing="0.5">${esc(line)}</text>`,
      )
      .join('\n    ')}
  </g>
  ${
    subtitle
      ? `<text x="72" y="${subtitleBaseline}" font-family='${SANS}' font-size="30" font-weight="500" fill="${color}">${esc(subtitle)}</text>`
      : ''
  }

  <rect x="900" y="142" width="228" height="348" fill="${SURFACE}" stroke="${BORDER}" stroke-width="1.5"/>
  <g clip-path="url(#panelClip)">${renderMotif(seed, color)}</g>

  ${tagsLine ? `<text x="72" y="480" font-family='${SANS}' font-size="20" font-weight="500" fill="${color}">${esc(tagsLine)}</text>` : ''}

  <line x1="72" y1="510" x2="1128" y2="510" stroke="${HAIRLINE}" stroke-width="1.5"/>
  <text x="72" y="562" font-family='${SANS}' font-size="20" letter-spacing="1.2" fill="${INK_MUTED}">${esc(footerLeft)}</text>
  <text x="1128" y="562" text-anchor="end" font-family='${MONO}' font-size="18" letter-spacing="1.5" fill="${INK_MUTED}">ohesg.com/blog</text>
</svg>`;
}

export interface PostOgOptions {
  title: string;
  category: PostCategory;
  date: string;
  tags: string[];
  seed?: string;
}

export function renderPostOgSvg({ title, category, date, tags, seed }: PostOgOptions): string {
  const categoryLabel = CATEGORIES[category].label;
  const color = category === 'notes' ? SEAL : ACCENT;
  const tagText = tags.slice(0, 5).map((tag) => `#${tag}`).join('  ');
  const tagsLine = tagText ? truncateText(tagText, 780 / 20) : '';
  return shell({
    title,
    topRight: categoryLabel,
    footerLeft: `${date} · ${categoryLabel}`,
    tagsLine,
    color,
    seed: hashString(seed ?? title),
    ariaLabel: `${title} · ${categoryLabel}`,
  });
}

export function renderDefaultOgSvg(): string {
  return shell({
    title: SITE_TITLE,
    topRight: '个人博客',
    subtitle: SITE_TAGLINE,
    footerLeft: `${AUTHOR.name} · ${AUTHOR.location}`,
    color: ACCENT,
    seed: hashString('ohesg-blog-default'),
    ariaLabel: `${SITE_TITLE} · ${SITE_TAGLINE}`,
  });
}
