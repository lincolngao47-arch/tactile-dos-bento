import type { LocalizedText } from '../i18n/ui';

export interface BookItem {
  id: string;
  title: LocalizedText;
  author: LocalizedText;
  categoryKey: 'design' | 'systems' | 'craft' | 'essays';
  category: LocalizedText;
  yearRead: string;
  score: number;
  takeaway: LocalizedText;
}

export const BOOKSHELF: BookItem[] = [
  {
    id: 'b-01',
    title: { en: 'The Timeless Way of Building', zh: '建筑的永恒之道' },
    author: { en: 'Christopher Alexander', zh: '克里斯托弗·亚历山大' },
    categoryKey: 'design',
    category: { en: 'Design', zh: '设计' },
    yearRead: '2026',
    score: 94,
    takeaway: {
      en: 'Living spaces—and living interfaces—emerge from repeatable patterns tuned to real human habits.',
      zh: '有生命力的空间与界面，都生长于贴合真实人类习惯的可复用模式之中。',
    },
  },
  {
    id: 'b-02',
    title: { en: 'Designing Data-Intensive Applications', zh: '数据密集型应用系统设计' },
    author: { en: 'Martin Kleppmann', zh: '马丁·克莱普曼' },
    categoryKey: 'systems',
    category: { en: 'Systems', zh: '系统' },
    yearRead: '2026',
    score: 96,
    takeaway: {
      en: 'The clearest map of durability, state, and tradeoffs in modern distributed software.',
      zh: '理解现代分布式软件中状态、一致性与工程权衡最清晰的地图。',
    },
  },
  {
    id: 'b-03',
    title: { en: 'Grid Systems in Graphic Design', zh: '平面设计中的网格系统' },
    author: { en: 'Josef Müller-Brockmann', zh: '约瑟夫·米勒-布罗克曼' },
    categoryKey: 'design',
    category: { en: 'Design', zh: '设计' },
    yearRead: '2026',
    score: 92,
    takeaway: {
      en: 'Constraints do not flatten personality; disciplined grids create the quiet stage where accents sing.',
      zh: '秩序不会抹杀个性；严谨的网格反而为点睛之笔搭好了最安静的舞台。',
    },
  },
  {
    id: 'b-04',
    title: { en: 'A Philosophy of Software Design', zh: '软件设计哲学' },
    author: { en: 'John Ousterhout', zh: '约翰·奥斯特豪特' },
    categoryKey: 'systems',
    category: { en: 'Systems', zh: '系统' },
    yearRead: '2026',
    score: 91,
    takeaway: {
      en: 'Deep modules with simple interfaces beat shallow abstractions scattered across forty tiny files.',
      zh: '接口简洁、内部厚重的深模块，永远胜过拆成几十个碎片的浅层抽象。',
    },
  },
  {
    id: 'b-05',
    title: { en: 'The Elements of Typographic Style', zh: '字体排印风格要素' },
    author: { en: 'Robert Bringhurst', zh: '罗伯特·布林赫斯特' },
    categoryKey: 'design',
    category: { en: 'Design', zh: '设计' },
    yearRead: '2025',
    score: 90,
    takeaway: {
      en: 'Typography exists to honor content—measure, rhythm, and contrast matter more than novelty.',
      zh: '排印存在的意义是成全内容；行宽、节奏与对比度远比花哨的新奇感重要。',
    },
  },
  {
    id: 'b-06',
    title: { en: 'Working in Public', zh: '公开协作：开源软件的诞生与演进' },
    author: { en: 'Nadia Eghbal', zh: '娜迪亚·埃格巴尔' },
    categoryKey: 'essays',
    category: { en: 'Culture & Essays', zh: '观察与随笔' },
    yearRead: '2025',
    score: 88,
    takeaway: {
      en: 'Sharp anatomy of how modern indie maintainers balance attention, community, and sustainable scope.',
      zh: '精准剖析了当代独立开发者如何在注意力、社区反馈与可持续边界之间找到平衡。',
    },
  },
  {
    id: 'b-07',
    title: { en: 'The Design of Everyday Things', zh: '设计心理学' },
    author: { en: 'Don Norman', zh: '唐·诺曼' },
    categoryKey: 'craft',
    category: { en: 'Product Craft', zh: '产品工艺' },
    yearRead: '2025',
    score: 89,
    takeaway: {
      en: 'Affordances, signifiers, and immediate feedback make tools legible without a single tutorial popup.',
      zh: '清晰的可供性、意符与即时反馈，能让工具无需任何弹窗教程就自然易懂。',
    },
  },
  {
    id: 'b-08',
    title: { en: 'Thinking in Systems', zh: '系统之美' },
    author: { en: 'Donella H. Meadows', zh: '德内拉·梅多斯' },
    categoryKey: 'systems',
    category: { en: 'Systems', zh: '系统' },
    yearRead: '2025',
    score: 93,
    takeaway: {
      en: 'Feedback loops explain why small default changes outperform heroic manual interventions.',
      zh: '理解反馈回路后就会明白，微调系统默认值往往比英勇的人工救火更有效。',
    },
  },
  {
    id: 'b-09',
    title: { en: 'Shop Class as Soulcraft', zh: '摩托车修理店的未来工作哲学' },
    author: { en: 'Matthew B. Crawford', zh: '马修·克劳福德' },
    categoryKey: 'craft',
    category: { en: 'Product Craft', zh: '产品工艺' },
    yearRead: '2025',
    score: 87,
    takeaway: {
      en: 'Real agency comes from touching the work directly and seeing whether the machine actually runs.',
      zh: '真正的掌控感来自亲手触碰问题本身，并亲眼验证机器是否顺畅运转。',
    },
  },
  {
    id: 'b-10',
    title: { en: 'The Art of Doing Science and Engineering', zh: '科学与工程的艺术' },
    author: { en: 'Richard W. Hamming', zh: '理查德·汉明' },
    categoryKey: 'essays',
    category: { en: 'Culture & Essays', zh: '观察与随笔' },
    yearRead: '2024',
    score: 95,
    takeaway: {
      en: 'Style in engineering is not decoration—it is taste honed by choosing first-rate problems.',
      zh: '工程中的风格绝非点缀，而是在持续选择一流问题过程中磨砺出的品味。',
    },
  },
];
