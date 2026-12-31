---
slugKey: signal-deck
locale: en
order: 2
title: Signal Deck
tagline: Zero-dependency local status wall and trace viewer for multi-agent engineering runs.
category: Developer Tools
year: "2026"
status: Open Source
role: Architecture & UI
stack: ["Node.js", "Server-Sent Events", "Vanilla CSS"]
featured: true
repoUrl: https://github.com
domainPreview: localhost:4170
---

## The problem

When running several autonomous agents in parallel, terminal output quickly becomes an unreadable wall of interleaved logs. You only care about three questions: *Which worker is blocked? What files changed? Did tests pass?*

## How Signal Deck solves it

Signal Deck watches structured JSONL event logs and serves a lightweight local dashboard over Server-Sent Events:

- **At-a-glance status tiles:** Active, waiting, verified, and blocked runs surface immediately with keyboard navigation.
- **Diff & verification receipts:** Inspect exact command exit codes and touched file paths without hunting through scrollback.
- **Zero framework footprint:** Ships as a single self-contained CLI binary with under 18 KB of client assets.
