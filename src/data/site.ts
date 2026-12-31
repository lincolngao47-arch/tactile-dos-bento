import type { LocalizedText } from '../i18n/ui';

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH FOR YOUR PERSONAL SITE
 * Edit this file to personalize your name, bio, city, links, principles,
 * tech stack, and highlights across both English and Chinese views.
 * ============================================================================
 */

export const SITE = {
  /** Short pixel-wordmark string rendered in the header (A-Z, 0-9, space) */
  wordmark: 'LIN MO',
  name: {
    en: 'Lin Mo',
    zh: '林默',
  } satisfies LocalizedText,
  handle: '@linmo',
  domain: 'linmo.dev',
  email: 'hello@linmo.dev',
  city: {
    en: 'Shanghai',
    zh: '上海',
  } satisfies LocalizedText,
  country: {
    en: 'China',
    zh: '中国',
  } satisfies LocalizedText,
  /** IANA timezone used for the live Bento clock */
  timezone: 'Asia/Shanghai',
  /** Shown on the Awards / Highlights Bento tile */
  highlightCount: 3,

  headline: {
    en: 'Product engineer & interface builder,',
    zh: '产品工程师与界面构建者，',
  } satisfies LocalizedText,
  headlineMuted: {
    en: 'based in Shanghai.',
    zh: '现居上海。',
  } satisfies LocalizedText,
  ethos: {
    en: 'I care about structural clarity, tactile craft, and software that feels calm after the hundredth time you open it.',
    zh: '在意清晰的结构、细腻的触感，以及在打开第一百次之后依然让人感到从容的软件。',
  } satisfies LocalizedText,

  heroPills: [
    { label: { en: 'Product engineer', zh: '产品工程师' }, href: '#stack', icon: 'code' },
    { label: { en: 'AI workflows', zh: 'AI 工作流' }, href: '#systems', icon: 'cpu' },
    { label: { en: 'Shanghai', zh: '上海' }, href: '#city', icon: 'pin' },
  ] as const,

  quote: {
    en: 'It is not finished until I have actually shipped and lived with it.',
    zh: '在真正上线并亲手用上之前，它都不算完成。',
  } satisfies LocalizedText,

  languageBadge: {
    level: 'EN / 中',
    segmentsFilled: 5,
    segmentsTotal: 6,
  },

  aboutShort: {
    headline: {
      en: 'Clarity first. Curiosity always.',
      zh: '清晰为先，保持好奇。',
    },
    body: {
      en: 'I build developer tools, thoughtful web apps, and local-first AI workflows. I treat design systems and code as one craft—writing in public to keep my thinking sharp.',
      zh: '我构建开发者工具、有温度的 Web 应用与本地优先的 AI 工作流。对我而言，设计系统与工程代码是同一门手艺；公开写作则是让思考保持锋利的方式。',
    },
  },

  sheetBanner: {
    prefix: { en: 'Building. ', zh: '构建，' },
    accent: { en: 'Simplifying. ', zh: '删繁就简，' },
    suffix: { en: 'Shipping.', zh: '持续交付。' },
  },

  aboutSections: {
    intro: {
      en: [
        'I am Lin Mo—an independent product engineer and interface designer working at the intersection of web craft, editorial systems, and AI-assisted tools.',
        'Over the past few years I have shipped web apps, interactive publishing tools, and developer workflows. I love software that respects attention: fast to load, legible in both light and dark rooms, and honest about what it does.',
        'This site blends two ideas I admire: a playful, tactile front door you can inspect at a glance, and a calm, structured archive of projects, essays, tools, and books that stays useful for years.',
      ],
      zh: [
        '我是林默（Lin Mo），一名独立产品工程师与界面设计实践者，长期关注 Web 工艺、内容系统与 AI 辅助工具的交汇处。',
        '过去几年里，我从零构建过协作工具、出版系统与个人效率软件。我偏爱尊重用户注意力的产品：加载迅捷、明暗双色都易读、克制而诚实。',
        '这个网站融合了两种我喜欢的形态：首页是充满触感与活力的卡片入口，一眼即可了解我正在做的事；深入之后则是冷静、有序的作品、文章、工具与阅读档案。',
      ],
    },
    now: {
      en: [
        'Building Meridian—a local-first research canvas that connects notes, browser clippings, and structured AI synthesis without locking your files in the cloud.',
        'Writing one careful essay each month about interface logic, bilingual typography, and small durable tools.',
        'Cataloging the books and essays that shaped how I think about systems and taste.',
      ],
      zh: [
        '正在打造 Meridian——一款本地优先的研究画布，把笔记、网页剪藏与结构化 AI 整理连在一起，文件始终留在你自己的硬盘里。',
        '保持每月写一篇长文的节奏，记录界面逻辑、中英双语排版与小型长寿工具的思考。',
        '整理过去几年深刻影响我系统观与审美的书籍和文章，持续更新在书架里。',
      ],
    },
  },

  principles: [
    {
      index: '01',
      title: { en: 'Ship it for real.', zh: '真正跑起来才算完成。' },
      body: {
        en: '“Should work” is an unverified guess. Real software earns trust when you run it on real data and refine every rough edge.',
        zh: '“应该能用”只是猜测。真正靠谱的软件，是在真实场景里反复运行并把毛刺全部磨平之后的产物。',
      },
      shortContrast: { en: 'Useful software over empty polish', zh: '有用胜过空洞的精致' },
    },
    {
      index: '02',
      title: { en: 'Structure before ornament.', zh: '先立结构，再谈装饰。' },
      body: {
        en: 'Clear hierarchy, honest typography, and generous spacing solve 80% of interface problems before a single gradient enters the frame.',
        zh: '清晰的层级、克制的字体排印与呼吸感，在加入任何炫技特效之前就已经解决了百分之八十的界面问题。',
      },
      shortContrast: { en: 'Clear structure over visual noise', zh: '清晰结构胜过视觉噪音' },
    },
    {
      index: '03',
      title: { en: 'Small scope, deep craft.', zh: '边界克制，打磨极致。' },
      body: {
        en: 'Do fewer things with unmistakable care. Every interaction should respond fast, respect motion preferences, and work with the keyboard.',
        zh: '宁可少做几个功能，也要把留下的每一处都做到经得起推敲：响应迅速、尊重动效偏好、支持键盘直达。',
      },
      shortContrast: { en: 'Fast iteration without losing taste', zh: '快速迭代但不丢审美' },
    },
  ],

  questions: [
    {
      en: 'What makes a software tool still feel calm after five years of daily use?',
      zh: '什么样的软件工具，在每天使用五年之后依然让人觉得从容顺手？',
    },
    {
      en: 'Where should AI act autonomously, and where should the human keep tactile control?',
      zh: '在哪些环节应该让 AI 自主执行，哪些环节必须把细腻的控制权留给人？',
    },
    {
      en: 'How can personal websites stay expressive without turning into fragile JavaScript bundles?',
      zh: '个人网站怎样才能既有鲜明表达力，又不变成笨重脆弱的前端包袱？',
    },
    {
      en: 'Which defaults silently shape the quality of our thinking every day?',
      zh: '有哪些不起眼的默认设置，正在每天悄无声息地塑造我们的思考质量？',
    },
  ] satisfies LocalizedText[],

  stackGroups: [
    {
      group: { en: 'Languages', zh: '编程语言' },
      items: [
        {
          name: 'TypeScript',
          note: {
            en: 'Type safety that lets me refactor fearlessly at midnight.',
            zh: '让我在深夜也敢放心重构的类型安全底座。',
          },
        },
        {
          name: 'Python',
          note: {
            en: 'Fast glue for data pipelines, evaluation scripts, and AI tooling.',
            zh: '用于数据脚本、评测管线与 AI 原型验证的瑞士军刀。',
          },
        },
        {
          name: 'CSS',
          note: {
            en: 'Modern native layout, light-dark(), view transitions, and zero runtime bloat.',
            zh: '现代原生布局、明暗色函数与视图过渡，无需额外运行时开销。',
          },
        },
      ],
    },
    {
      group: { en: 'Web & Apps', zh: 'Web 与应用' },
      items: [
        {
          name: 'Astro',
          note: {
            en: 'Content-first static architecture with crisp HTML and surgical islands.',
            zh: '以内容为核心的静态架构，干净输出 HTML 并按需注入交互。',
          },
        },
        {
          name: 'React',
          note: {
            en: 'When an app needs rich canvas state and composable client interactions.',
            zh: '当产品需要复杂画布状态与高互动组件时的可靠选择。',
          },
        },
        {
          name: 'Node.js',
          note: {
            en: 'Local CLIs, build scripts, and lightweight backend workers.',
            zh: '用于本地命令行工具、构建脚本与轻量服务。',
          },
        },
        {
          name: 'SQLite',
          note: {
            en: 'Single-file durability—fast, inspectable, and trivial to back up.',
            zh: '单文件持久化，快速、可检视、备份零心智负担。',
          },
        },
      ],
    },
    {
      group: { en: 'Systems & AI', zh: '基础设施与 AI' },
      items: [
        {
          name: 'Cloudflare',
          note: {
            en: 'Edge static hosting, Workers, and zero-drama global delivery.',
            zh: '边缘静态托管与 Workers，全球访问稳定省心。',
          },
        },
        {
          name: 'Gemini / Claude',
          note: {
            en: 'Thought partners and coding amplifiers—never a substitute for taste.',
            zh: '思考伙伴与工程放大器，但品味与判断必须由自己把握。',
          },
        },
        {
          name: 'Git',
          note: {
            en: 'Small atomic commits as a permanent lab notebook.',
            zh: '用清晰细小的提交记录，写就一份可回溯的工程日志。',
          },
        },
      ],
    },
  ],

  dailyMachines: {
    en: 'MacBook Pro M4 & a quiet Linux mini-server',
    zh: 'MacBook Pro M4 与一台安静的 Linux 迷你主机',
  } satisfies LocalizedText,

  socials: [
    { label: 'GitHub', href: 'https://github.com', handle: '@linmo' },
    { label: 'X / Twitter', href: 'https://x.com', handle: '@linmo_dev' },
    { label: 'Email', href: 'mailto:hello@linmo.dev', handle: 'hello@linmo.dev' },
  ],
};
