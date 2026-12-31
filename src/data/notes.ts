import type { LocalizedText } from '../i18n/ui';

export interface ShortNote {
  id: string;
  date: string;
  tag: LocalizedText;
  body: LocalizedText;
}

export const SHORT_NOTES: ShortNote[] = [
  {
    id: 'n-01',
    date: '2026-12-18',
    tag: { en: 'Interface', zh: '界面' },
    body: {
      en: 'A good color-blocked tile should feel like painted enamel on heavy paper—not a neon banner fighting for clicks.',
      zh: '一块好的色块卡片应当像厚纸上的釉面漆，克制、有份量，而不是四处抢点击率的霓虹横幅。',
    },
  },
  {
    id: 'n-02',
    date: '2026-11-30',
    tag: { en: 'AI Craft', zh: 'AI 工艺' },
    body: {
      en: 'Orchestrating multiple coding agents only speeds you up once your specs and verification loops are sharper than your typing speed.',
      zh: '编排多智能体真正带来加速的前提，是你的需求边界和验收循环比打字速度更清晰。',
    },
  },
  {
    id: 'n-03',
    date: '2026-11-12',
    tag: { en: 'Typography', zh: '排印' },
    body: {
      en: 'Pairing Geist Mono metadata with a geometric grotesque display face and native system CJK keeps bilingual pages under 40 KB of webfonts.',
      zh: '用 Geist Mono 处理数字与元信息，配合几何展示体与系统原生中文字体，双语页面字体体积可以压到 40 KB 以内。',
    },
  },
  {
    id: 'n-04',
    date: '2026-10-21',
    tag: { en: 'Web Platform', zh: 'Web 平台' },
    body: {
      en: 'Native <dialog>, light-dark(), and @view-transition quietly retired three libraries I used to install on day one of every site.',
      zh: '原生 <dialog>、light-dark() 与 @view-transition 悄无声息地淘汰了我以前建站第一天必装的三个依赖库。',
    },
  },
  {
    id: 'n-05',
    date: '2026-09-29',
    tag: { en: 'Personal Sites', zh: '个人网站' },
    body: {
      en: 'Publishing an /llms.txt alongside RSS feels like the natural successor to a clean sitemap: welcoming both humans and their agents.',
      zh: '在 RSS 之外再提供一份 /llms.txt，就像是站点地图在今天的自然延伸——同时善待人类读者与他们的智能助手。',
    },
  },
  {
    id: 'n-06',
    date: '2026-09-08',
    tag: { en: 'Workflow', zh: '工作流' },
    body: {
      en: 'Every month I delete one dashboard I stopped checking and replace it with a plain Markdown log.',
      zh: '每个月我都会删掉一个不再打开的仪表盘，换成一份朴素的 Markdown 日志。',
    },
  },
];
