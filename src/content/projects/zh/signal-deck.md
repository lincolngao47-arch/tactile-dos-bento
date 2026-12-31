---
slugKey: signal-deck
locale: zh
order: 2
title: Signal Deck
tagline: 零依赖的本地状态墙与轨迹查看器，专为多智能体并行开发打造。
category: 开发者工具
year: "2026"
status: 开源项目
role: 架构与界面
stack: ["Node.js", "Server-Sent Events", "Vanilla CSS"]
featured: true
repoUrl: https://github.com
domainPreview: localhost:4170
---

## 痛点所在

当多个编码智能体同时工作时，终端日志很快就会混成一片难以阅读的瀑布。你真正关心的其实只有三个问题：*谁卡住了？改动了哪些文件？验证有没有通过？*

## 解决思路

Signal Deck 监听结构化的 JSONL 事件流，通过 Server-Sent Events 提供轻量级本地看板：

- **一眼看清状态：** 运行中、等待输入、已验证与阻塞状态清晰分层，支持键盘快速切换。
- **改动与验收回执：** 直接查看每个任务触碰的文件与测试退出码，无需在终端回滚翻找。
- **极简依赖：** 单命令启动，前端静态资源不到 18 KB。
