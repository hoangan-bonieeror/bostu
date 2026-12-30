---
title: "Tech Radar Dec 8 · week 50/2026"
summary: "Highlights: wrong-nebula/sculta, simplexai-labs/linger, sao-coding/locus"
date: 2026-12-08
category: tech-radar
tags: [tech-radar, ai-backend, data, testing]
type: radar
cover: "content/covers/tech-radar-2026-12-08.svg"
author: "Tech Radar Bot"
---

> [!NOTE]
> 🤖 This post was compiled automatically by **Tech Radar Bot** on December 8, 2026 from GitHub (4), GitHub Releases (6), Hacker News (8), DEV Community (13). Each item is grouped by topic and linked to the matching section of this blog.

## 📊 This week at a glance

```mermaid
pie showData
    title Items per topic
    "Databases & data" : 7
    "AI for backend developers" : 6
    "Security & auth" : 5
    "APIs & service communication" : 5
    "Testing & quality" : 3
    "Caching, queues & events" : 2
    "Containers, CI/CD & infrastructure" : 2
    "Architecture & observability" : 1
```

| Topic | Items | Related section |
|---|---:|---|
| 🗄️ Databases & data | 7 | [🗄️ Database Design](#/c/database) |
| 🤖 AI for backend developers | 6 | [🔌 Backend](#/c/backend) |
| 🛡️ Security & auth | 5 | [🔌 Backend](#/c/backend) |
| 🔌 APIs & service communication | 5 | [🔌 Backend](#/c/backend) |
| 🧪 Testing & quality | 3 | [🚀 CI/CD & DevOps](#/c/cicd) |
| ⚡ Caching, queues & events | 2 | [🏗️ System Design](#/c/system-design) |
| 🐳 Containers, CI/CD & infrastructure | 2 | [🚀 CI/CD & DevOps](#/c/cicd) |
| 🔭 Architecture & observability | 1 | [🏗️ System Design](#/c/system-design) |

## 🔥 Top 5 highlights

### 1. wrong-nebula/sculta

**GitHub** · ⭐ 13k · Rust · new repo · 🤖 AI for backend developers · 📅 2026-12-02 · ⏱ ~2 min read

![wrong-nebula/sculta](https://opengraph.githubassets.com/1/wrong-nebula/sculta "GitHub")

A 1.2 MB pure-Rust rewrite of headless Blender built for AI agents — 3D B-rep modeling engine, CLI, and MCP server

> “A 1.7 MB native / 0.8 MB WASM pure-Rust headless 3D polyhedral modeling engine built for AI agents — CLI, WASM, and MCP server.”
> — *GitHub*

**📌 Key points**

- Let your coding agent set Sculta up: paste into Claude Code, Codex, Cursor, or Antigravity:
- Agent setup runbook: docs/agent-setup.md
- LLM Agent Skill: SKILL.md
- Machine-readable index: llms.txt

> [!TIP]
> **Why it matters:** Modern backends increasingly integrate LLMs, vector search and agents — a skill in high demand.

[Read more →](https://github.com/wrong-nebula/sculta)

### 2. simplexai-labs/linger

**GitHub** · ⭐ 6.4k · TypeScript · new repo · 🤖 AI for backend developers · 📅 2026-11-10 · ⏱ ~6 min read

![simplexai-labs/linger](https://opengraph.githubassets.com/1/simplexai-labs/linger "GitHub")

Linger is An Open-Source Personal Agent That Runs Fully on Your PC. We aim to break Big Tech’s grip on AI by bringing powerful local AI to everyday computers through efficient model–harness co-design, so everyone can…

> “Linger is an open-source personal agent with a Claude-class brain running locally on your PC.”
> — *GitHub*

**📌 Key points**

- A Claude-class brain, running locally. A 125B model on a 12 GB GPU, on everyday Macs and PCs.
- The Grok Bot experience on your PC. Zero token fees for local inference.
- A loyal AI sidekick. It remembers what matters, proactively gets things done, and keeps your data on your device.
- 🚀 2026-11: Added PolyStrata v0.2.20-poly.6 with Inkling 2 Mini support — up to 53 tok/s on an 8 GB laptop GPU, 68 tok/s on a 12 GB RTX…

> [!TIP]
> **Why it matters:** Modern backends increasingly integrate LLMs, vector search and agents — a skill in high demand.

[Read more →](https://github.com/simplexai-labs/linger)

### 3. sao-coding/locus

**GitHub** · ⭐ 265 · Rust · new repo · 🗄️ Databases & data · 📅 2026-11-17 · ⏱ ~3 min read

![sao-coding/locus](https://opengraph.githubassets.com/1/sao-coding/locus "GitHub")

A fast, smooth database client for Windows. Built with Rust and GPUI.

> “A database client for Windows that stays smooth. GPU-rendered, written in Rust, one small exe.”
> — *GitHub*

**📌 Key points**

- Production is locked by default. A connection marked Production is read-only. Writes need a timed unlock, every writing statement asks for…
- One window. Spaces, vertical tabs, split panes, and a command palette for everything else.
- Spaces: group connections and tabs, each with its own colors and icon
- Vertical tabs; split the work area into up to 4 panes (Ctrl+Shift+M zooms one temporarily)

> [!TIP]
> **Why it matters:** Most performance problems live in the data layer — knowing new tools helps you pick the right store for each job.

[Read more →](https://github.com/sao-coding/locus)

### 4. Ty 1.0: Fast Python type checker and language server

**Hacker News** · ▲ 732 points · 💬 162 comments · 🧪 Testing & quality · 📅 2026-12-01 · ⏱ ~8 min read

![Ty 1.0: Fast Python type checker and language server](https://astral.sh/static/OpenGraph/ty.png "astral.sh")

TL;DR: ty is an extremely fast Python type checker and language server, written in Rust, and designed as an alternative to tools like mypy, Pyright, and Pyrefly. ty is now the default and most widely-deployed type checker at OpenAI, providing coverage for many millions of lines…

> “TL;DR: ty is an extremely fast Python type checker and language server, written in Rust, and designed as an alternative to tools like mypy, Pyright, and Pyrefly. ty is now the default and most widely-deployed type checker at OpenAI, providing coverage for many millions of lines…”
> — *astral.sh*

**🗂️ What it covers:** Type checking performance # · Type checker adoption # · ty’s PyPI downloads grew 29x between October 2025 and October 2026 · Type checking in practice # · Inferring types from context # · Pydantic support #

> [!TIP]
> **Why it matters:** Good testing tools let you refactor and deploy without fear.

[Read more →](https://astral.sh/blog/ty-1.0) · [HN discussion](https://news.ycombinator.com/item?id=50717444)

### 5. Critical Vulnerability Chain in TeamViewer Clients

**Hacker News** · ▲ 531 points · 💬 146 comments · 🛡️ Security & auth · 📅 2026-12-07

> [!TIP]
> **Why it matters:** One vulnerability can undo everything — security knowledge needs regular refreshing.

[Read more →](https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/) · [HN discussion](https://news.ycombinator.com/item?id=50793983)

## 🚀 New releases of tools you know

| Tool | Version | Date | Notes |
|---|---|---|---|
| [sqlalchemy/sqlalchemy](https://github.com/sqlalchemy/sqlalchemy/releases/tag/rel_2_1_10) | `rel_2_1_10` | 2026-12-04 | 2.1.10 Released: December 4, 2026 orm - \[orm\] \[bug\] Fixed several issues where an ORM-enabled dml.update() or dml.delete() using synchronize… |
| [fastapi/fastapi](https://github.com/fastapi/fastapi/releases/tag/0.165.2) | `0.165.2` | 2026-12-05 | 🐛 Fix OpenTelemetry 1.46 logging compatibility; 📝 Document CSRF risks when using Pydantic's Json type; 🔧 Publish coverage reports with Artifact Viewer |
| [honojs/hono](https://github.com/honojs/hono/releases/tag/v5.0.0) | `v5.0.0` | 2026-12-08 | Runtime adapters in @hono/ packages; hono/handler and defineHandler(); Signals for Hono JSX |
| [redis/redis](https://github.com/redis/redis/releases/tag/8.12.1) | `8.12.1` | 2026-12-04 | With TLS enabled, clients could hang in the TLS handshake (and stay in CLIENT LIST) once the server had more than 1024 connections, due to an out-of-bounds read in the… |
| [temporalio/temporal](https://github.com/temporalio/temporal/releases/tag/v1.32.3) | `v1.32.3` | 2026-12-07 | Backport Nexus completion request ID validation to v1.32.x; Backport #13144 to release/v1.32.x; \[v1.32.x\] Validate migrated schedule state |
| [dbt-labs/dbt-core](https://github.com/dbt-labs/dbt/releases/tag/v2.0.15) | `v2.0.15` | 2026-12-03 | Allow empty or omitted artifact source account lists to include all accounts in the selected deployment.; BigQuery: read dataset location with the BigQuery API instead… |

## 🧭 By topic

### 🔌 APIs & service communication

- **[Keep Concurrent AI Requests Separate in NestJS with AsyncLocalStorage](https://dev.to/gde/keep-concurrent-ai-requests-separate-in-nestjs-with-asynclocalstorage-39lj)** — Two users start agent work at the same time. One closes the connection. The other request continues.... _(DEV · ❤️ 21 reactions)_
- **[The webhook nobody signs](https://dev.to/lawaloyinlola/the-webhook-nobody-signs-1bpp)** — A webhook endpoint is a public door that accepts instructions from strangers who say they are your vendor. Two real ones from a production app: a shared secret that has to survive log files, and an HMAC that breaks if… _(DEV · ❤️ 6 reactions)_
- **[Fifteen payment providers, one webhook: notes from building payment infrastructure in Kenya](https://dev.to/mukuvi/fifteen-payment-providers-one-webhook-notes-from-building-payment-infrastructure-in-kenya-47o)** — What actually breaks when you normalise M-PESA, Airtel Money, T-Kash and bank callbacks into a single event: idempotency, delivery vs settlement, and name checks before a payout. _(DEV · ❤️ 0 reactions)_

### 🗄️ Databases & data

- **[Cloud SQL disaster recovery across regions: one approval, a fence, and what eight failovers taught us](https://dev.to/gde/cloud-sql-disaster-recovery-across-regions-one-approval-a-fence-and-what-eight-failovers-taught-222f)** — A designated DR replica, the write endpoint and a Cloud Workflow in the recovery region. An alert starts it, a person approves it, and the old primary is fenced. Measured in eight failovers and sixteen switchovers. _(DEV · ❤️ 21 reactions)_
- **[What SQLite does when two processes write at once](https://dev.to/remdore/what-sqlite-does-when-two-processes-write-at-once-59m0)** — A lot of small apps now run on SQLite in production, and the advice that comes with it is always the... _(DEV · ❤️ 14 reactions)_
- **[Advent of DevOps and Advent of Postgres 2026: One Small, Real Problem a Day This December](https://dev.to/devopsdaily/advent-of-devops-and-advent-of-postgres-2026-one-small-real-problem-a-day-this-december-5ce6)** — Two free advent calendars are running this December, and both are open now. Advent of DevOps gives... _(DEV · ❤️ 12 reactions)_
- **[What happens to MongoDB writes when the primary dies](https://dev.to/alexgeorgiev17/what-happens-to-mongodb-writes-when-the-primary-dies-4c9g)** — I killed a MongoDB primary mid-write with SIGKILL and measured a write outage of roughly 10.4 seconds across three trials, while asking the same primary to step down gracefully produced no failed writes at all. _(DEV · ❤️ 11 reactions)_

### 🐳 Containers, CI/CD & infrastructure

- **[Wax: A User-Friendly Syntax for WebAssembly](https://tarides.com/blog/2026-11-26-wax/)** — The runtime of wasm\_of\_ocaml, the OCaml-to-WebAssembly compiler developed alongside js\_of\_ocaml, is nearly 27,000 lines of WebAssembly written by hand. It is the library of primitives that compiled OCaml code calls into for strings, polymorphic comparison, hashing, marshalling… _(Hacker News · ▲ 213 points · 💬 57 comments)_
- **[I Provisioned My Keycloak Infrastructure With Terraform. Here’s What I’d Automate](https://dev.to/hadil/i-provisioned-my-keycloak-infrastructure-with-terraform-heres-what-id-automate-57oa)** — Keycloak Terraform automation gives teams a way to manage identity infrastructure through... _(DEV · ❤️ 109 reactions)_

### 🔭 Architecture & observability

- **[Logtide 1.8.0: Our p95 Was Wrong (Metrics Rebuilt, Plus MCP for AI Agents)](https://dev.to/polliog/logtide-180-our-p95-was-wrong-metrics-rebuilt-plus-mcp-for-ai-agents-2fib)** — The 1.7.0 post ended with a list of what was next: UPS and RAID monitoring, Redfish, per-host... _(DEV · ❤️ 7 reactions)_

### 🛡️ Security & auth

- **[Can we stop with the vulnerability fear, uncertainty and doubt, please](https://shubs.io/can-we-stop-with-the-vulnerability-fear-uncertainty-and-doubt-please/)** — I'm not sure why I have to be the one to say this. AI is fantastic, it's capable of finding incredibly obscure, complex vulnerabilities, but making each one a media extraordinaire is showing a lack of constraint, sometimes traded for vanity. These last few months, I've spent a… _(Hacker News · ▲ 345 points · 💬 258 comments)_
- **[DKIM was introduced at a unlucky time; or, happy 20 years of CVE-2008-0166](https://dreamstation.systems/personal/dkimdebian.html)** — From 2006 to 2008, the Debian package (and downstream packages like Ubuntu’s) of the cryptography library OpenSSL had a very bad bug where most of the entropy that was powering the random number generator was not being fed into the pool. After the patch, the only varying input… _(Hacker News · ▲ 243 points · 💬 38 comments)_
- **[AI-Driven Scam Economy: Persuasion Knowledge, Consumer Vulnerability Empowerment](https://journals.sagepub.com/doi/10.1177/10949968261487442)** _(Hacker News · ▲ 154 points · 💬 71 comments)_
- **[I tried to prove my secret-sharing tool correct in Lean 4. The proof found an attack.](https://dev.to/khaledsaeed18/i-tried-to-prove-my-secret-sharing-tool-correct-in-lean-4-the-proof-found-an-attack-3bol)** — I'm taking a cryptography course in my master's degree this semester. When we reached AES, we had to... _(DEV · ❤️ 10 reactions)_

### 🧪 Testing & quality

- **[I looked at a public demo without being asked: 27 findings, 52 refutations](https://dev.to/mansio/i-looked-at-a-public-demo-without-being-asked-27-findings-52-refutations-4pig)** — Two dated working notes — one private, one unlisted — about a public product: what was observed, what did not hold, and why I am writing this myself instead of calling it a pen test. _(DEV · ❤️ 17 reactions)_
- **[Mocking an API you don't own: patching fetch/XHR in the page, then exporting the mock to Playwright and MSW](https://dev.to/change03/mocking-an-api-you-dont-own-patching-fetchxhr-in-the-page-then-exporting-the-mock-to-playwright-3no1)** — The API that ruins my test runs is never mine. It is the payment provider that returns 402 on a card... _(DEV · ❤️ 1 reactions)_

### 🤖 AI for backend developers

- **[sol1560/Captae](https://github.com/sol1560/Captae)** — Local media downloader and library for macOS, Windows and Linux, with a browser extension and an MCP server for AI assistants _(GitHub · ⭐ 2.2k · Rust · new repo)_
- **[LLM UI smells and how to avoid them](https://gist.github.com/birep/bb865b2799d3f86d55fde62d7911afbb)** — "The worst thing you can have in cinema is an unmotivated camera move. If you're panning across a scene, you better be following something moving through it, and that thing must have importance to the story. Otherwise, it's just 'Look at me, I'm a director' bullshit. A… _(Hacker News · ▲ 1.1k points · 💬 349 comments)_
- **[OpenAI mcpfs: MCP Filesystem Tools](https://github.com/openai/mcpfs)** — Expose one or more MCP servers as a read-only filesystem. Mount it locally with Linux FUSE or serve it to a Linux guest over vhost-user virtio-fs. Open resource and skill files with normal Unix tools. Run each mounted tool as a shell command with named options or JSON input.… _(Hacker News · ▲ 138 points · 💬 60 comments)_
- **[Comparing the 5 Best LLM Gateways for Routing, Cost Control, & Security](https://dev.to/devstackhub/comparing-the-5-best-llm-gateways-for-routing-cost-control-security-mi3)** — LiteLLM, OpenRouter, and Cloudflare AI Gateway are the three LLM gateways I would shortlist first.... _(DEV · ❤️ 33 reactions)_

## ✅ To-do this week

- [ ] 🤖 Try it with **wrong-nebula/sculta**: Add a semantic-search endpoint (pgvector) or a small MCP server to a project.
- [ ] 🗄️ Try it with **sao-coding/locus**: Re-run a few familiar JOIN/GROUP BY queries on it and compare the query plans.
- [ ] 🧪 Try it with **Ty 1.0: Fast Python type checker and language server**: Write three tests for an important endpoint with it.
- [ ] 🛡️ Try it with **Critical Vulnerability Chain in TeamViewer Clients**: Review your project against the OWASP checklist and try one technique from this post.
- [ ] 📚 Read one more post in [🔌 Backend](#/c/backend).

## ⚙️ About this bot

The bot runs every Monday via GitHub Actions (`.github/workflows/tech-radar.yml`), pulls data from GitHub, Hacker News and DEV, scores items by popularity and backend relevance, opens each link to read its content (README, release notes, articles — respecting robots.txt), and publishes this post. Only short excerpts are quoted, always with a link to the source. Change sources, keywords and topics in `scripts/tech-radar/config.mjs`.
