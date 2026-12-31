import type { LocalizedText } from '../i18n/ui';

export interface UsesCategory {
  id: string;
  index: string;
  title: LocalizedText;
  summary: LocalizedText;
  items: {
    name: string;
    detail: LocalizedText;
    tag: LocalizedText;
  }[];
}

export const USES_CATEGORIES: UsesCategory[] = [
  {
    id: 'machines',
    index: '01',
    title: { en: 'Desk & Machines', zh: '桌面与主机' },
    summary: {
      en: 'Quiet, portable hardware that stays cool during long builds and local inference.',
      zh: '安静、便携、在长时构建与本地推理时依然冷静的硬件组合。',
    },
    items: [
      {
        name: 'MacBook Pro 14" (M4 Pro)',
        tag: { en: 'Primary', zh: '主力机' },
        detail: {
          en: 'My daily workstation for interface engineering, Astro builds, and design reviews.',
          zh: '日常开发、静态站点构建与设计评审的绝对主力。',
        },
      },
      {
        name: 'Linux Mini-Server (x86 / 32GB)',
        tag: { en: 'Home Lab', zh: '家庭服务器' },
        detail: {
          en: 'Runs personal cron jobs, RSS aggregators, and local backups over a private mesh.',
          zh: '承载定时任务、RSS 聚合与私有网络内的自动备份。',
        },
      },
      {
        name: '27" 4K Matte Display',
        tag: { en: 'Monitor', zh: '显示器' },
        detail: {
          en: 'Crisp HiDPI rendering makes hairline borders and CJK stroke weights effortless to inspect.',
          zh: '高像素密度让 1px 细线与中文字重在白天夜晚都清晰锐利。',
        },
      },
      {
        name: 'Low-Profile Tactile Keyboard',
        tag: { en: 'Input', zh: '输入设备' },
        detail: {
          en: '75% layout with remapped Caps Lock to Esc/Ctrl for effortless terminal navigation.',
          zh: '75% 配列，将 Caps Lock 映射为 Esc/Ctrl，终端切换行云流水。',
        },
      },
    ],
  },
  {
    id: 'code-ai',
    index: '02',
    title: { en: 'Code & AI Workflow', zh: '编程与 AI 工作流' },
    summary: {
      en: 'Fast editors, clean terminals, and scoped AI collaborators with explicit verification.',
      zh: '响应迅速的编辑器、干净的终端，以及边界清晰、结果可验证的 AI 协作流。',
    },
    items: [
      {
        name: 'Antigravity & VS Code',
        tag: { en: 'Editor', zh: '编辑器' },
        detail: {
          en: 'Agentic workflows for multi-file architecture paired with surgical manual editing.',
          zh: '多文件架构交给智能体协作，细节手感亲手微调。',
        },
      },
      {
        name: 'Ghostty + Zsh',
        tag: { en: 'Terminal', zh: '终端' },
        detail: {
          en: 'GPU-accelerated terminal with minimal prompt, ripgrep, fd, and fzf.',
          zh: 'GPU 加速终端，搭配精简提示符、ripgrep、fd 与 fzf。',
        },
      },
      {
        name: 'Astro + Vanilla CSS',
        tag: { en: 'Web Stack', zh: 'Web 架构' },
        detail: {
          en: 'Ships zero unnecessary JS by default while embracing modern CSS tokens and View Transitions.',
          zh: '默认零冗余 JS，充分发挥现代 CSS 变量与原生视图过渡的威力。',
        },
      },
      {
        name: 'Obsidian + Plain Markdown',
        tag: { en: 'Notes', zh: '笔记' },
        detail: {
          en: 'Every essay, reading note, and project spec starts as a portable local .md file.',
          zh: '每篇长文、读书笔记与项目文档都从本地纯文本 Markdown 开始。',
        },
      },
    ],
  },
  {
    id: 'carry',
    index: '03',
    title: { en: 'Design & Everyday Carry', zh: '设计与随身物品' },
    summary: {
      en: 'Tools for capturing ideas away from the desk without carrying a studio.',
      zh: '离开书桌也能随时记录灵感的轻便装备。',
    },
    items: [
      {
        name: 'Figma & Excalidraw',
        tag: { en: 'Visuals', zh: '视觉设计' },
        detail: {
          en: 'Excalidraw for fast architecture diagrams, Figma for pixel-accurate component tokens.',
          zh: '用 Excalidraw 速写系统结构，用 Figma 校准组件像素与令牌。',
        },
      },
      {
        name: 'Dot-Grid Pocket Notebook',
        tag: { en: 'Analog', zh: '纸笔' },
        detail: {
          en: 'Bento layouts and navigation maps still come together fastest with a 0.38mm gel pen.',
          zh: '网格布局与信息架构草图，依然是用 0.38mm 签字笔推演最快。',
        },
      },
      {
        name: 'Compact Pocket Camera',
        tag: { en: 'Capture', zh: '影像' },
        detail: {
          en: 'For city walks, hardware textures, and quiet evening light.',
          zh: '记录城市漫步、工业质地与傍晚安静的光线。',
        },
      },
      {
        name: 'Voice-to-Markdown Capture',
        tag: { en: 'Voice', zh: '语音输入' },
        detail: {
          en: 'Turning walking thoughts into clean bilingual drafts before returning to the keyboard.',
          zh: '散步时口述想法，回到键盘前就已经整理好干净的草稿。',
        },
      },
    ],
  },
];
