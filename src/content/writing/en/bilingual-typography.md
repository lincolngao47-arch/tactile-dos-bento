---
slugKey: bilingual-typography
locale: en
title: Practical Notes on Bilingual EN / 中文 Web Typography
summary: Pairing Latin grotesques and monospace numerals with system CJK fonts for crisp hierarchy without multi-megabyte downloads.
publishedAt: 2026-07-15
tags: ["Typography", "i18n", "Web Performance"]
readingMinutes: 4
featured: true
---

Designing a site that reads equally well in English and Chinese is mostly an exercise in rhythm and restraint.

Downloading full CJK webfont subsets often pushes initial page payloads past several megabytes—and slows down first paint right when a visitor is forming their first impression.

## The stack that works reliably

- **System CJK first for Chinese glyphs:** `PingFang SC`, `Hiragino Sans GB`, `Noto Sans CJK SC`, and `Microsoft YaHei` render sharply across macOS, iOS, Linux, and Windows at zero network cost.
- **Targeted Latin display & mono fonts:** Load compact Latin subsets of `Bricolage Grotesque`, `DM Sans`, and `Geist Mono` so headings, prose, dates, and code tags carry unmistakable personality.
- **Line-height breathing room:** Give body copy at least `1.65–1.78` line-height so dense Chinese characters and Latin acronyms share comfortable vertical cadence, and enable `font-variant-numeric: tabular-nums` on every clock, counter, and date column.
