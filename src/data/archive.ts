import type { LocalizedText } from '../i18n/ui';

export type ArchiveKind = 'ship' | 'award' | 'talk' | 'essay';

export interface ArchiveEntry {
  id: string;
  date: string;
  year: string;
  kind: ArchiveKind;
  cityKey: 'shanghai' | 'beijing' | 'tokyo' | 'singapore' | 'sanfrancisco';
  cityLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  meta: LocalizedText;
  href?: string;
}

export interface CityPin {
  key: ArchiveEntry['cityKey'];
  label: LocalizedText;
  /** Normalized coordinates on stylized 760x360 world-strip SVG */
  x: number;
  y: number;
}

export const CITY_PINS: CityPin[] = [
  { key: 'shanghai', label: { en: 'Shanghai', zh: '上海' }, x: 545, y: 174 },
  { key: 'beijing', label: { en: 'Beijing', zh: '北京' }, x: 526, y: 132 },
  { key: 'tokyo', label: { en: 'Tokyo', zh: '东京' }, x: 616, y: 158 },
  { key: 'singapore', label: { en: 'Singapore', zh: '新加坡' }, x: 492, y: 266 },
  { key: 'sanfrancisco', label: { en: 'San Francisco', zh: '旧金山' }, x: 146, y: 150 },
];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'a-01',
    date: '2026-12-08',
    year: '2026',
    kind: 'ship',
    cityKey: 'shanghai',
    cityLabel: { en: 'Shanghai', zh: '上海' },
    title: {
      en: 'Meridian v1.0 Public Launch',
      zh: 'Meridian v1.0 公开发布',
    },
    summary: {
      en: 'Shipped the local-first research canvas with offline Markdown sync and visual citation graphs.',
      zh: '正式发布本地优先研究画布，支持离线 Markdown 同步与可视化引用图谱。',
    },
    meta: { en: 'Product Release', zh: '产品发布' },
    href: '/projects/meridian',
  },
  {
    id: 'a-02',
    date: '2026-10-19',
    year: '2026',
    kind: 'award',
    cityKey: 'beijing',
    cityLabel: { en: 'Beijing', zh: '北京' },
    title: {
      en: 'Best Craft Award — Open Tools Hackathon',
      zh: '最佳工艺奖 · 开源工具黑客松',
    },
    summary: {
      en: '48-hour build of Signal Deck, a zero-dependency local status wall for multi-agent runs.',
      zh: '48 小时打造 Signal Deck，一款零依赖的多智能体运行状态墙，获得评委最佳工艺奖。',
    },
    meta: { en: '1st Place · Team of 3', zh: '一等奖 · 三人协作' },
    href: '/projects/signal-deck',
  },
  {
    id: 'a-03',
    date: '2026-08-26',
    year: '2026',
    kind: 'talk',
    cityKey: 'tokyo',
    cityLabel: { en: 'Tokyo', zh: '东京' },
    title: {
      en: 'Talk: Designing Calm Bilingual Web Interfaces',
      zh: '主题分享：设计从容的中英双语 Web 界面',
    },
    summary: {
      en: 'Shared practical patterns on mixing monospace metadata with geometric grotesques and system CJK.',
      zh: '分享等宽元信息、几何展示体与系统原生中日文字体混排的工程实践。',
    },
    meta: { en: 'Web Craft Meetup', zh: '前端工艺交流会' },
  },
  {
    id: 'a-04',
    date: '2026-06-14',
    year: '2026',
    kind: 'award',
    cityKey: 'shanghai',
    cityLabel: { en: 'Shanghai', zh: '上海' },
    title: {
      en: 'Audience Favorite — Indie Builders Weekend',
      zh: '最受观众喜爱奖 · 独立构建者周末',
    },
    summary: {
      en: 'Presented GlyphCast, a live kinetic typography & audio transcript studio running in the browser.',
      zh: '现场演示纯浏览器运行的动态排印与播客转录工作台 GlyphCast。',
    },
    meta: { en: 'People’s Choice', zh: '观众票选第一' },
    href: '/projects/glyphcast',
  },
  {
    id: 'a-05',
    date: '2026-03-11',
    year: '2026',
    kind: 'essay',
    cityKey: 'singapore',
    cityLabel: { en: 'Singapore', zh: '新加坡' },
    title: {
      en: 'Essay: Why Local-First Tools Age Better',
      zh: '长文：为什么本地优先的软件更经得起时间考验',
    },
    summary: {
      en: 'Notes from rebuilding my entire reading and writing workflow around portable plain files.',
      zh: '把个人全部阅读与写作流迁回可迁移纯文本文件之后的复盘与原则。',
    },
    meta: { en: '6 min read', zh: '6 分钟阅读' },
    href: '/writing/calm-local-tools',
  },
  {
    id: 'a-06',
    date: '2025-11-05',
    year: '2025',
    kind: 'award',
    cityKey: 'sanfrancisco',
    cityLabel: { en: 'San Francisco', zh: '旧金山' },
    title: {
      en: 'Finalist — AI Interface Design Showcase',
      zh: '入围决赛 · AI 界面设计展',
    },
    summary: {
      en: 'Recognized for FieldNotes’ human-in-the-loop review cards and keyboard-first triage.',
      zh: '凭借 FieldNotes 的人机协同审阅卡片与键盘优先交互入选年度展示。',
    },
    meta: { en: 'Top 5 Finalist', zh: '年度前五入围' },
    href: '/projects/fieldnotes',
  },
  {
    id: 'a-07',
    date: '2025-07-22',
    year: '2025',
    kind: 'ship',
    cityKey: 'shanghai',
    cityLabel: { en: 'Shanghai', zh: '上海' },
    title: {
      en: 'FieldNotes Open Beta',
      zh: 'FieldNotes 公开测试版上线',
    },
    summary: {
      en: 'Released a lightweight web clipper that converts messy articles into structured reading cards.',
      zh: '发布轻量级网页摘录工具，将冗长文章整理成结构化阅读卡片。',
    },
    meta: { en: 'Open Beta', zh: '公开测试' },
    href: '/projects/fieldnotes',
  },
  {
    id: 'a-08',
    date: '2025-03-18',
    year: '2025',
    kind: 'talk',
    cityKey: 'beijing',
    cityLabel: { en: 'Beijing', zh: '北京' },
    title: {
      en: 'Panel: Small Teams Building High-Craft Software',
      zh: '圆桌对谈：小团队如何打造高完成度软件',
    },
    summary: {
      en: 'Discussed cutting scope aggressively so two engineers can ship with studio-grade polish.',
      zh: '讨论如何果断收缩需求边界，让两三人的小团队也能做出工作室级的完成度。',
    },
    meta: { en: 'Design & Code Salon', zh: '设计与工程沙龙' },
  },
];

export const AWARDS_LIST = ARCHIVE_ENTRIES.filter((entry) => entry.kind === 'award');
