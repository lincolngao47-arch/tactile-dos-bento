---
slugKey: bilingual-typography
locale: zh
title: 中英双语 Web 排版的几个实用细节
summary: 在不引入数兆中文字体包的前提下，如何将拉丁展示字体、等宽数字与系统原生中文优雅混排。
publishedAt: 2026-07-15
tags: ["字体排印", "双语", "Web 性能"]
readingMinutes: 4
featured: true
---

做好一个中英文阅读体验同样出色的网站，核心在于节奏与克制。

直接引入完整中文字体包动辄数兆，往往拖慢首屏呈现；而盲目套用纯英文字体的紧凑行高，又会让中文段落显得拥挤喘不过气。

## 经得起考验的字体策略

- **中文字形交给系统原生栈：** `PingFang SC`、`Hiragino Sans GB`、`Noto Sans CJK SC` 与 `Microsoft YaHei` 零网络开销，在各主流桌面与移动设备上都足够清晰。
- **拉丁标题与等宽数字精准加载：** 仅加载轻量拉丁子集的 `Bricolage Grotesque`、`DM Sans` 与 `Geist Mono`，让标题性格、日期列对齐与代码块细节拉满。
- **留足行高呼吸感：** 正文保持 `1.65–1.78` 的行高，让方块汉字与英文缩写自然舒展；在时钟、计数器与文章日期栏统一开启 `tabular-nums`，彻底消除数字跳动。
