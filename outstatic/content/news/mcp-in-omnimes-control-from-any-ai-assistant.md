---
title: 'MCP is now in OmniMES — control your production system from any AI assistant'
status: 'published'
author:
  name: 'OmniMES'
  picture: 'https://avatars.githubusercontent.com/u/166378457?v=4'
slug: 'mcp-in-omnimes-control-from-any-ai-assistant'
description: 'The Model Context Protocol is now live in OmniMES (version 4.3.0). Connect Claude, ChatGPT, Cursor or Copilot, paste a token, and use plain language to build dashboards, configure machines and read production state — with no UI clicking and no SQL.'
coverImage: '/images/omnimes-mcp-cover.png'
lang: 'en'
publishedAt: '2026-07-23T09:00:00.000Z'
---

As of version **4.3.0**, OmniMES ships with built-in support for **MCP (Model Context Protocol)** — an open standard that lets any AI assistant connect directly to your [manufacturing execution system (MES)](/en/mes-system). You plug in Claude Desktop, ChatGPT, Cursor or Copilot, paste a token, and use natural language to build dashboards, configure machines and statuses, and read the live production state — with no UI clicking and no SQL to write.

<video controls width="100%" preload="metadata" poster="/images/omnimes-mcp-cover-en.jpg">
  <source src="/videos/omnimes-mcp-en.mp4" type="video/mp4" />
  Your browser does not support HTML5 video playback.
</video>

> **Disclaimer:** The name „WOODCRAFT" and the plant shown in the video are **fictional** — used solely to demonstrate the MCP protocol in OmniMES. No deployment took place at any company by this name. Any resemblance to existing entities is coincidental.

## What you get

- **Connected in a minute** — a ready-made Claude Desktop extension with the server address and token already filled in, or a manual paste into any MCP-capable assistant. No Python or Node install required.
- **Control by conversation** — "build a dashboard with machine availability and energy cost per unit for the selected machine park" and moments later you have a finished Redash dashboard made of a dozen charts.
- **Configuration without the UI** — plant structure (parks, lines, machines), machine statuses, alarms, schedules, and OmniEnergy measurement sources and points.
- **Your data, your rules** — choose the model deliberately: commercial (Claude, GPT, Gemini) for quality, free via OpenRouter (Llama, Qwen, DeepSeek) for cost, or local (Ollama, LM Studio) when data must stay inside the factory network. Raw machine telemetry stays **read-only**.

For a plant, this means a production manager or process engineer can query the MES system about machine data directly and get an answer in minutes, instead of waiting for someone to put a report together.

See the full step-by-step scenario — from an empty system to a finished dashboard — in the article: [MCP in OmniMES in practice](/en/blog/mcp-in-omnimes-in-practice-dashboard-in-one-prompt). The complete list of changes is in the [changelog](/en/changelog).
