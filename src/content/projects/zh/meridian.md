---
slugKey: meridian
locale: zh
order: 1
title: Meridian
tagline: 本地优先的研究画布，把 Markdown 笔记、网页摘录与结构化 AI 整理连在一起。
category: 本地优先 AI
year: "2026"
status: 运行中
role: 发起人 · 设计与工程
stack: ["TypeScript", "SQLite", "Web Workers", "Local Markdown"]
featured: true
liveUrl: https://linmo.dev
repoUrl: https://github.com
domainPreview: meridian.app
---

## 为什么做 Meridian

市面上的研究工具常常让人陷入两难：要么把所有资料交进封闭的云端空间，文件被锁死在私有格式里；要么把笔记散落在本地文件夹里，缺乏直观的全景视角。

**Meridian** 试图把两者的优点结合起来：每一条笔记、引文与综合卡片都是硬盘上干净的纯文本 Markdown 文件，同时通过本地 SQLite FTS5 建立索引，离线也能毫秒级检索。

## 核心设计原则

- **文件优先的持久性：** 用任意文本编辑器打开目录，链接、元数据与引用都保持清晰可读。
- **边界明确的 AI 协作：** AI 整理出的关联建议与摘要会先进入审阅托盘，绝不静默改写你的原文。
- **键盘优先的整理流：** 全局 `⌘K` 面板、单键归档与细腻的空间卡片，让长时间研究依然从容。

## 架构摘要

画布基于可视区索引渲染，将向量比对与反向链接扫描卸载至后台 Web Worker。即使本地超过 4,000 篇笔记，冷启动仍保持在 120ms 以内。
