---
title: "Tech Radar Dec 1 · week 49/2026"
summary: "Highlights: INK-Q/agy-fast, gary23w/f-ck_data_brokers, liustack/sqlite"
date: 2026-12-01
category: tech-radar
tags: [tech-radar, ai-backend, data, devops]
type: radar
cover: "content/covers/tech-radar-2026-12-01.svg"
author: "Tech Radar Bot"
---

> [!NOTE]
> 🤖 This post was compiled automatically by **Tech Radar Bot** on December 1, 2026 from GitHub (6), GitHub Releases (6), Hacker News (8), DEV Community (14). Each item is grouped by topic and linked to the matching section of this blog.

This week highlights major performance advances in databases like PostgreSQL 19 and new optimized SQLite drivers, alongside key developments in backend security and AI-powered tooling.

## 📊 This week at a glance

```mermaid
pie showData
    title Items per topic
    "Databases & data" : 7
    "AI for backend developers" : 6
    "Containers, CI/CD & infrastructure" : 6
    "APIs & service communication" : 4
    "Architecture & observability" : 4
    "Security & auth" : 4
    "Caching, queues & events" : 2
    "Testing & quality" : 1
```

| Topic | Items | Related section |
|---|---:|---|
| 🗄️ Databases & data | 7 | [🗄️ Database Design](#/c/database) |
| 🤖 AI for backend developers | 6 | [🔌 Backend](#/c/backend) |
| 🐳 Containers, CI/CD & infrastructure | 6 | [🚀 CI/CD & DevOps](#/c/cicd) |
| 🔌 APIs & service communication | 4 | [🔌 Backend](#/c/backend) |
| 🔭 Architecture & observability | 4 | [🏗️ System Design](#/c/system-design) |
| 🛡️ Security & auth | 4 | [🔌 Backend](#/c/backend) |
| ⚡ Caching, queues & events | 2 | [🏗️ System Design](#/c/system-design) |
| 🧪 Testing & quality | 1 | [🚀 CI/CD & DevOps](#/c/cicd) |

## 🔥 Top 5 highlights

### 1. INK-Q/agy-fast

**GitHub** · ⭐ 3.0k · TypeScript · new repo · 🤖 AI for backend developers · 📅 2026-11-19 · ⏱ ~5 min read

![INK-Q/agy-fast](https://opengraph.githubassets.com/1/INK-Q/agy-fast "GitHub")

A local plugin that accelerates Google Antigravity workflows by batching MCP calls and reducing unnecessary data uploads for developers.

**📌 Key points**

- 0 disk spills across 134 consecutive v0.2.x MCP calls — strict ≤8.8 KB UTF-8 inline cap prevents Antigravity's output.txt spill-to-disk…
- 0 lazy-load schema-read turns — compact schemas are inlined directly in rules/AGENTS.md.
- Resilient & inline-safe: Uses rg when installed with automatic Node.js fallback, auto-recovers common LLM glob mistakes (\| alternation and…
- Inline verify: Optionally runs a build/typecheck/test command right after writing, stripping noisy logs (e.g., Pino/Bunyan info JSON,…

> [!TIP]
> **Why it matters:** Modern backends increasingly integrate LLMs, vector search and agents — a skill in high demand.

[Read more →](https://github.com/INK-Q/agy-fast)

### 2. gary23w/f-ck\_data\_brokers

**GitHub** · ⭐ 3.4k · Python · new repo · 🤖 AI for backend developers · 📅 2026-11-26 · ⏱ ~8 min read

![gary23w/f-ck\_data\_brokers](https://opengraph.githubassets.com/1/gary23w/f-ck_data_brokers "GitHub")

A Python script that automates sending data opt-out and deletion requests to data brokers without requiring external dependencies.

**📌 Key points**

- Gets the list of registered data brokers. All 600 and more.
- Writes each one a real legal deletion and opt-out letter in your name, quoting the law where you live.
- Sends the letters from your own free mailbox, or hands them to you ready to send.
- Reads what they write back and tells you which excuse it is and what to answer.

> [!TIP]
> **Why it matters:** Modern backends increasingly integrate LLMs, vector search and agents — a skill in high demand.

[Read more →](https://github.com/gary23w/f-ck_data_brokers)

### 3. liustack/sqlite

**GitHub** · ⭐ 223 · Assembly · new repo · 🗄️ Databases & data · 📅 2026-11-03 · ⏱ ~6 min read

![liustack/sqlite](https://opengraph.githubassets.com/1/liustack/sqlite "GitHub")

A high-performance, cgo-free SQLite driver for Go with built-in Cloudflare R2 backup support, ideal for lightweight backend services.

**📌 Key points**

- A write on its own (db.Exec of an INSERT, UPDATE or DELETE) needs nothing more. Writes that come at the same time are committed together.
- A transaction that reads and then writes waits its turn for the write lock at BEGIN, so it never fails halfway:
- Writes never wait for the upload. A slow or unreachable store never slows a write or makes it fail. Changes wait on disk next to the…
- Nothing else to deploy. It is a package in your program, so the deploy stays one binary, with no Litestream process beside it.

> [!TIP]
> **Why it matters:** Most performance problems live in the data layer — knowing new tools helps you pick the right store for each job.

[Read more →](https://github.com/liustack/sqlite)

### 4. Unkernel: Real Linux kernel, compiled to WebAssembly

**Hacker News** · ▲ 615 points · 💬 172 comments · 🐳 Containers, CI/CD & infrastructure · 📅 2026-11-28

![Unkernel: Real Linux kernel, compiled to WebAssembly](https://unkernel.dev/og.png "unkernel")

A real Linux kernel compiled to WebAssembly, capable of booting rapidly into a shell environment.

> [!TIP]
> **Why it matters:** Packaging and automated deploys let you ship to production on your own.

[Read more →](https://unkernel.dev) · [HN discussion](https://news.ycombinator.com/item?id=50674218)

### 5. yzsind/mydb

**GitHub** · ⭐ 255 · Rust · new repo · 🗄️ Databases & data · 📅 2026-11-16 · ⏱ ~9 min read

![yzsind/mydb](https://opengraph.githubassets.com/1/yzsind/mydb "GitHub")

A Rust-built MySQL-compatible database supporting hybrid transactional-analytical workloads and native vector retrieval for AI applications.

**📌 Key points**

- Text generation: AIGENERATE accepts a prompt or text message history for summarization, classification, extraction, and answer generation…
- Online index and primary key creation: regular and unique B-tree indexes and newly added primary keys allow concurrent DML while being…
- Read-compatible column changes: adding columns without storage rewrites, compatible type modifications, and some metadata-only changes…
- Online column type changes: supported physical rewrites use shadow storage and incremental catch-up, allowing concurrent reads and writes…

> [!TIP]
> **Why it matters:** Most performance problems live in the data layer — knowing new tools helps you pick the right store for each job.

[Read more →](https://github.com/yzsind/mydb)

## 🚀 New releases of tools you know

| Tool | Version | Date | Notes |
|---|---|---|---|
| [nestjs/nest](https://github.com/nestjs/nest/releases/tag/v12.6.3) | `v12.6.3` | 2026-11-26 | This NestJS release improves test module configuration flexibility and standardizes gRPC exception handling. |
| [honojs/hono](https://github.com/honojs/hono/releases/tag/v4.13.23) | `v4.13.23` | 2026-11-26 | A Hono security release fixing routing vulnerabilities related to arbitrary HTTP method names. |
| [valkey-io/valkey](https://github.com/valkey-io/valkey/releases/tag/9.2.1) | `9.2.1` | 2026-11-26 | A Valkey release addressing server crash issues and replication synchronization bugs. |
| [docker/compose](https://github.com/docker/compose/releases/tag/v5.8.1) | `v5.8.1` | 2026-11-27 | Docker Compose updates improving OCI cache loading efficiency and container lifecycle hook management. |
| [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes/releases/tag/v1.37.3) | `v1.37.3` | 2026-11-25 | A Kubernetes maintenance release containing bug fixes and binary download updates. |
| [pola-rs/polars](https://github.com/pola-rs/polars/releases/tag/py-2.2.0) | `py-2.2.0` | 2026-11-24 | Polars introduces performance optimizations for out-of-core joins and parallel streaming aggregations. |

## 🧭 By topic

### 🔌 APIs & service communication

- **[Which OpenAPI Codegen Should You Choose in 2026? 🤔 openapi-typescript vs Hey API vs Orval vs Kubb v5 🔥](https://dev.to/necoz/which-openapi-codegen-should-you-choose-in-2026-openapi-typescript-vs-hey-api-vs-orval-vs-kubb-m8c)** — An overview comparing TypeScript OpenAPI code generation tools to help developers choose the right ecosystem. _(DEV · ❤️ 102 reactions)_
- **[Schedule social media posts from a Next.js app without leaking your API key](https://dev.to/publora/schedule-social-media-posts-from-a-nextjs-app-without-leaking-your-api-key-3jfh)** — A guide on implementing secure server-side social media scheduling in Next.js to prevent API key leakage. _(DEV · ❤️ 10 reactions)_
- **[How a Duplicate Debit Almost Reached Our Customers, and the Webhook Pattern That Prevents It](https://dev.to/rafengenharia/how-a-duplicate-debit-almost-reached-our-customers-and-the-webhook-pattern-that-prevents-it-1mm2)** — An analysis of duplicate webhook processing caused by timeouts and how the Idempotency Key pattern prevents it. _(DEV · ❤️ 2 reactions)_

### 🗄️ Databases & data

- **[Minipg: PostgreSQL as a Single Executable](https://progrium.github.io/minipg/)** — A tool packaging PostgreSQL into a single executable with self-contained local data directories, avoiding complex server setup. _(Hacker News · ▲ 301 points · 💬 47 comments)_
- **[What Changes When You Upgrade from PostgreSQL 18 to 19](https://rishigoomar.com/postgresql-19-what-changes-when-you-upgrade-from-18)** — An evaluation of performance changes and new features when upgrading applications from PostgreSQL 18 to 19. _(Hacker News · ▲ 136 points · 💬 74 comments)_
- **[Turning on Postgres logical replication without a restart](https://dev.to/alexgeorgiev17/turning-on-postgres-logical-replication-without-a-restart-4b35)** — PostgreSQL 19 now allows enabling logical replication slots without requiring a server restart. _(DEV · ❤️ 12 reactions)_
- **[I killed a SQLite writer mid-commit to see what would survive](https://dev.to/alexgeorgiev17/i-killed-a-sqlite-writer-mid-commit-to-see-what-would-survive-b38)** — An experimental analysis of SQLite WAL-mode durability when write processes are abruptly terminated. _(DEV · ❤️ 7 reactions)_

### 🐳 Containers, CI/CD & infrastructure

- **[Tabernetes: A Kubernetes cluster whose nodes are browser tabs](https://tabernet.es/)** — An experimental setup turning browser tabs into lightweight nodes within a Kubernetes cluster. _(Hacker News · ▲ 226 points · 💬 75 comments)_
- **[git bisect doesn't work on lockfiles — so I built whichdep](https://dev.to/devel0mer/git-bisect-doesnt-work-on-lockfiles-so-i-built-whichdep-4d37)** — Introducing a command-line tool to track down dependency changes when git bisect fails on lockfiles. _(DEV · ❤️ 14 reactions)_
- **[I planted 7 bugs in my Terraform for local LLMs to find. The best find was one I didn't plant.](https://dev.to/aws-builders/i-planted-7-bugs-in-my-terraform-for-local-llms-to-find-the-best-find-was-one-i-didnt-plant-4hdk)** — Sharing experiences on using local AI models to audit Terraform infrastructure and detect implicit IAM permission flaws. _(DEV · ❤️ 6 reactions)_
- **[\[Kalamos Development\] Auto-Update Lessons: Private Key Isolation, Build-Signing Separation, Key Rotation, and CI Queuing](https://dev.to/gde/kalamos-development-auto-update-lessons-private-key-isolation-build-signing-separation-key-4g)** — A development recap covering auto-update mechanics, private key isolation, and CI queue management. _(DEV · ❤️ 3 reactions)_

### 🔭 Architecture & observability

- **[alemarrulli-svg/jet-reports-skill](https://github.com/alemarrulli-svg/jet-reports-skill)** — An AI skill that transforms YAML report specifications into ready-to-run Excel workbooks for enterprise systems. _(GitHub · ⭐ 215 · HTML · new repo)_
- **[Grafana 12.4.16, 13.0.14, 13.1.11, 13.2.7 and 13.3.2 (multiple CVEs)](https://grafana.com/grafana/download)** — Security update announcements addressing multiple CVE vulnerabilities across several Grafana versions. _(Hacker News · ▲ 160 points · 💬 27 comments)_
- **[I Built Projects Before I Learned System Design. Here's What Changed.](https://dev.to/sneha_kumari/i-built-projects-before-i-learned-system-design-heres-what-changed-3dha)** — A reflective look at how building individual projects first helps solidify overall system design intuition. _(DEV · ❤️ 7 reactions)_
- **[The Evolution of etcd Storage: A Distributed /etc in RAM (v0.1 - v0.4)](https://dev.to/frosnerd/the-evolution-of-etcd-storage-a-distributed-etc-in-ram-v01-v04-3d3o)** — The early evolution of etcd's storage engine from an in-memory directory tree to distributed consensus. _(DEV · ❤️ 1 reactions)_

### 🛡️ Security & auth

- **[JWT Says ‘Admin’. Should Your API Believe It?](https://dev.to/hadil/jwt-says-admin-should-your-api-believe-it-4m4m)** — A reminder that relying solely on role claims inside JWTs without proper backend validation is a security risk. _(DEV · ❤️ 102 reactions)_
- **[I Know It's You, But I Can't Prove It](https://dev.to/codingwithjiro/i-know-its-you-but-i-cant-prove-it-39i2)** — A discussion on the technical challenges of reliably authenticating user identities in web applications. _(DEV · ❤️ 36 reactions)_
- **[CVE-Harta: Autonomous Vulnerability Remediation](https://dev.to/kitarp29/cve-harta-autonomous-vulnerability-remediation-5e1h)** — An automated vulnerability remediation project designed to handle the surging volume of CVEs in modern software. _(DEV · ❤️ 9 reactions)_
- **[Testing Shirudo on AWS to Mitigate a Linux Kernel Vulnerability Without Rebooting](https://dev.to/aws-builders/testing-shirudo-on-aws-to-mitigate-a-linux-kernel-vulnerability-without-rebooting-76e)** — Testing kernel mitigation strategies on AWS to address Linux vulnerabilities without requiring system reboots. _(DEV · ❤️ 8 reactions)_

### 🤖 AI for backend developers

- **[LLM agents work for their parent companies, not for you](https://michaelharley.net/posts/2026/11/01/llm-agents-work-for-their-parent-companies-not-for-you/)** — A critical perspective on how commercial LLM agents primarily serve their parent companies rather than users. _(Hacker News · ▲ 1.0k points · 💬 417 comments)_
- **[jackulau/coding.sh](https://github.com/jackulau/coding.sh)** — An open-source, local-first observability tool to track AI agent activities, prompt usage, and execution costs. _(GitHub · ⭐ 316 · TypeScript · new repo)_
- **[I built an LLM where Gemini 4 wrote the initial weights as code](https://weights-as-code.pages.dev/)** — Research on weight-space programming where an LLM generates code filling sparse tables for language models. _(Hacker News · ▲ 499 points · 💬 166 comments)_
- **[Google Will Make AI Agents Use Its MCP Servers. The Gmail One Can't Send Email](https://techstackups.com/articles/google-workspace-ai-agents-mcp/)** — An analysis of Google Workspace MCP servers and current API restrictions regarding automated email sending. _(Hacker News · ▲ 427 points · 💬 340 comments)_

## ✅ To-do this week

- [ ] 🤖 Try it with **INK-Q/agy-fast**: Add a semantic-search endpoint (pgvector) or a small MCP server to a project.
- [ ] 🗄️ Try it with **liustack/sqlite**: Re-run a few familiar JOIN/GROUP BY queries on it and compare the query plans.
- [ ] 🐳 Try it with **Unkernel: Real Linux kernel, compiled to WebAssembly**: Write a Dockerfile + a GitHub Actions workflow for your project using it.
- [ ] 📚 Read one more post in [🔌 Backend](#/c/backend).

## ⚙️ About this bot

The bot runs every Monday via GitHub Actions (`.github/workflows/tech-radar.yml`), pulls data from GitHub, Hacker News and DEV, scores items by popularity and backend relevance, opens each link to read its content (README, release notes, articles — respecting robots.txt), and publishes this post. Only short excerpts are quoted, always with a link to the source. Change sources, keywords and topics in `scripts/tech-radar/config.mjs`.
