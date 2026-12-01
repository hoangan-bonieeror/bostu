---
title: "Tech Radar 01/12 · tuần 49/2026"
summary: "Nổi bật: INK-Q/agy-fast, gary23w/f-ck_data_brokers, liustack/sqlite"
date: 2026-12-01
category: tech-radar
tags: [tech-radar, ai-backend, data, devops]
type: radar
cover: "content/covers/tech-radar-2026-12-01.svg"
author: "Tech Radar Bot"
---

> [!NOTE]
> 🤖 Bài viết được **Tech Radar Bot** tổng hợp tự động ngày 1/12/2026 từ GitHub (6), GitHub Releases (6), Hacker News (8), DEV Community (14). Mỗi mục được xếp theo chủ đề và liên kết tới chuyên mục tương ứng trên blog.

Tuần này đánh dấu nhiều cải tiến lớn về hiệu năng cơ sở dữ liệu như PostgreSQL 19 và các driver SQLite tối ưu hóa mới, cùng với xu hướng bảo mật và công cụ AI hỗ trợ phát triển backend.

## 📊 Toàn cảnh tuần này

```mermaid
pie showData
    title Số mục theo chủ đề
    "Database & dữ liệu" : 7
    "AI cho backend developer" : 6
    "Container, CI/CD & hạ tầng" : 6
    "API & giao tiếp dịch vụ" : 4
    "Kiến trúc & observability" : 4
    "Bảo mật & xác thực" : 4
    "Cache, hàng đợi & event" : 2
    "Kiểm thử & chất lượng" : 1
```

| Chủ đề | Số mục | Chuyên mục liên quan |
|---|---:|---|
| 🗄️ Database & dữ liệu | 7 | [🗄️ Thiết kế database](#/c/database) |
| 🤖 AI cho backend developer | 6 | [🔌 Backend](#/c/backend) |
| 🐳 Container, CI/CD & hạ tầng | 6 | [🚀 CI/CD & DevOps](#/c/cicd) |
| 🔌 API & giao tiếp dịch vụ | 4 | [🔌 Backend](#/c/backend) |
| 🔭 Kiến trúc & observability | 4 | [🏗️ Thiết kế hệ thống](#/c/system-design) |
| 🛡️ Bảo mật & xác thực | 4 | [🔌 Backend](#/c/backend) |
| ⚡ Cache, hàng đợi & event | 2 | [🏗️ Thiết kế hệ thống](#/c/system-design) |
| 🧪 Kiểm thử & chất lượng | 1 | [🚀 CI/CD & DevOps](#/c/cicd) |

## 🔥 Top 5 đáng chú ý

### 1. INK-Q/agy-fast

**GitHub** · ⭐ 3.0k · TypeScript · repo mới · 🤖 AI cho backend developer · 📅 2026-11-19 · ⏱ ~5 phút đọc bài gốc

![INK-Q/agy-fast](https://opengraph.githubassets.com/1/INK-Q/agy-fast "GitHub")

Plugin cục bộ giúp tăng tốc độ làm việc với Google Antigravity bằng cách gộp các lệnh gọi MCP và giảm bớt lượng dữ liệu tải lên không cần thiết cho lập trình viên.

**📌 Điểm chính**

- Cắt giảm đáng kể thời gian chờ, số lượng token tiêu thụ và lưu lượng mạng tải lên.
- Gộp các thao tác tìm kiếm, chỉnh sửa nhiều tệp và kiểm tra cục bộ thành các lệnh gọi hàng loạt.
- Yêu cầu Node.js \>= 20 và tích hợp sẵn trong cấu hình người dùng mà không cần cài đặt qua npm phức tạp.

> [!TIP]
> **Vì sao nên quan tâm:** Backend hiện đại ngày càng phải tích hợp LLM, vector search và agent — đây là kỹ năng đang được tuyển nhiều.

[Xem chi tiết →](https://github.com/INK-Q/agy-fast)

### 2. gary23w/f-ck\_data\_brokers

**GitHub** · ⭐ 3.4k · Python · repo mới · 🤖 AI cho backend developer · 📅 2026-11-26 · ⏱ ~8 phút đọc bài gốc

![gary23w/f-ck\_data\_brokers](https://opengraph.githubassets.com/1/gary23w/f-ck_data_brokers "GitHub")

Tập lệnh Python tự động hóa việc gửi yêu cầu từ chối và xóa dữ liệu cá nhân đến các công ty môi giới dữ liệu mà không cần phụ thuộc bên ngoài.

**📌 Điểm chính**

- Hoạt động hoàn toàn cục bộ trên máy tính cá nhân và giữ thông tin của bạn được bảo mật.
- Hỗ trợ gửi email qua các nhà cung cấp phổ biến như Gmail, Outlook, Yahoo và iCloud.
- Giúp tiết kiệm thời gian bằng cách tự động hóa quá trình theo dõi và gửi lại yêu cầu xóa dữ liệu.

> [!TIP]
> **Vì sao nên quan tâm:** Backend hiện đại ngày càng phải tích hợp LLM, vector search và agent — đây là kỹ năng đang được tuyển nhiều.

[Xem chi tiết →](https://github.com/gary23w/f-ck_data_brokers)

### 3. liustack/sqlite

**GitHub** · ⭐ 223 · Assembly · repo mới · 🗄️ Database & dữ liệu · 📅 2026-11-03 · ⏱ ~6 phút đọc bài gốc

![liustack/sqlite](https://opengraph.githubassets.com/1/liustack/sqlite "GitHub")

Driver SQLite bằng Go hiệu năng cao, không dùng CGO, hỗ trợ sao lưu trực tiếp lên Cloudflare R2 rất hữu ích cho các kiến trúc dịch vụ nhỏ gọn.

**📌 Điểm chính**

- Biên dịch hoàn toàn tĩnh không cần trình biên dịch C, giúp việc xây dựng và phân phối binary dễ dàng hơn.
- Tối ưu hóa khả năng xử lý đồng thời cho các tiến trình ghi bằng cơ chế hàng đợi thông minh trong chế độ WAL.
- Tự động sao lưu dữ liệu lên Cloudflare R2 sau mỗi lần commit để đảm bảo an toàn.

> [!TIP]
> **Vì sao nên quan tâm:** Phần lớn sự cố hiệu năng nằm ở tầng dữ liệu — hiểu công cụ mới giúp bạn chọn đúng kho lưu trữ cho từng bài toán.

[Xem chi tiết →](https://github.com/liustack/sqlite)

### 4. Unkernel: Real Linux kernel, compiled to WebAssembly

**Hacker News** · ▲ 615 điểm · 💬 172 bình luận · 🐳 Container, CI/CD & hạ tầng · 📅 2026-11-28

![Unkernel: Real Linux kernel, compiled to WebAssembly](https://unkernel.dev/og.png "unkernel")

Nhân Linux thực thi được biên dịch sang WebAssembly, cho phép khởi động nhanh chóng vào giao diện dòng lệnh.

> [!TIP]
> **Vì sao nên quan tâm:** Biết đóng gói và tự động hóa deploy giúp bạn tự đưa sản phẩm lên production mà không cần người khác.

[Xem chi tiết →](https://unkernel.dev) · [Thảo luận trên HN](https://news.ycombinator.com/item?id=50674218)

### 5. yzsind/mydb

**GitHub** · ⭐ 255 · Rust · repo mới · 🗄️ Database & dữ liệu · 📅 2026-11-16 · ⏱ ~9 phút đọc bài gốc

![yzsind/mydb](https://opengraph.githubassets.com/1/yzsind/mydb "GitHub")

Cơ sở dữ liệu tương thích MySQL viết bằng Rust, hỗ trợ xử lý hỗn hợp (HTAP) và tìm kiếm vector gốc cho các ứng dụng AI.

**📌 Điểm chính**

- Cung cấp khả năng xử lý đồng thời các truy vấn giao dịch và phân tích trên cùng một tập dữ liệu.
- Tích hợp tìm kiếm toàn văn bản và vector ngay trong cơ sở dữ liệu thông qua câu lệnh SQL quen thuộc.
- Sử dụng tính năng Zone Maps tự động để tối ưu hóa hiệu suất quét bảng mà không cần tạo chỉ mục thủ công.

> [!TIP]
> **Vì sao nên quan tâm:** Phần lớn sự cố hiệu năng nằm ở tầng dữ liệu — hiểu công cụ mới giúp bạn chọn đúng kho lưu trữ cho từng bài toán.

[Xem chi tiết →](https://github.com/yzsind/mydb)

## 🚀 Bản phát hành mới của công cụ quen thuộc

| Công cụ | Phiên bản | Ngày | Ghi chú |
|---|---|---|---|
| [nestjs/nest](https://github.com/nestjs/nest/releases/tag/v12.6.3) | `v12.6.3` | 2026-11-26 | Bản cập nhật NestJS cải thiện khả năng cấu hình module kiểm thử và xử lý ngoại lệ gRPC nhất quán hơn. |
| [honojs/hono](https://github.com/honojs/hono/releases/tag/v4.13.23) | `v4.13.23` | 2026-11-26 | Bản vá bảo mật cho Hono xử lý các lỗ hổng định tuyến liên quan đến phương thức HTTP tùy ý. |
| [valkey-io/valkey](https://github.com/valkey-io/valkey/releases/tag/9.2.1) | `9.2.1` | 2026-11-26 | Bản cập nhật Valkey khắc phục một số sự cố sập máy chủ và lỗi đồng bộ hóa trong cấu hình phân tán. |
| [docker/compose](https://github.com/docker/compose/releases/tag/v5.8.1) | `v5.8.1` | 2026-11-27 | Docker Compose cải thiện việc tải trực tiếp từ bộ nhớ đệm OCI và quản lý các hook vòng đời container tốt hơn. |
| [kubernetes/kubernetes](https://github.com/kubernetes/kubernetes/releases/tag/v1.37.3) | `v1.37.3` | 2026-11-25 | Bản phát hành bảo trì Kubernetes mang lại các bản vá lỗi và cập nhật tài liệu nhị phân quan trọng. |
| [pola-rs/polars](https://github.com/pola-rs/polars/releases/tag/py-2.2.0) | `py-2.2.0` | 2026-11-24 | Polars bổ sung nhiều tối ưu hóa hiệu năng cho các phép nối dữ liệu ngoài bộ nhớ và tổng hợp dòng chảy song song. |

## 🧭 Theo chủ đề

### 🔌 API & giao tiếp dịch vụ

- **[Which OpenAPI Codegen Should You Choose in 2026? 🤔 openapi-typescript vs Hey API vs Orval vs Kubb v5 🔥](https://dev.to/necoz/which-openapi-codegen-should-you-choose-in-2026-openapi-typescript-vs-hey-api-vs-orval-vs-kubb-m8c)** — Bài viết so sánh các công cụ sinh mã nguồn từ OpenAPI trong TypeScript để giúp lập trình viên chọn giải pháp phù hợp. _(DEV · ❤️ 102 lượt thích)_
- **[Schedule social media posts from a Next.js app without leaking your API key](https://dev.to/publora/schedule-social-media-posts-from-a-nextjs-app-without-leaking-your-api-key-3jfh)** — Hướng dẫn xây dựng tính năng lên lịch mạng xã hội an toàn hoàn toàn phía server trong Next.js nhằm tránh lộ khóa API. _(DEV · ❤️ 10 lượt thích)_
- **[How a Duplicate Debit Almost Reached Our Customers, and the Webhook Pattern That Prevents It](https://dev.to/rafengenharia/how-a-duplicate-debit-almost-reached-our-customers-and-the-webhook-pattern-that-prevents-it-1mm2)** — Phân tích sự cố xử lý trùng lặp webhook do lỗi timeout và cách áp dụng mẫu Idempotency Key để phòng ngừa. _(DEV · ❤️ 2 lượt thích)_

### 🗄️ Database & dữ liệu

- **[Minipg: PostgreSQL as a Single Executable](https://progrium.github.io/minipg/)** — Công cụ đóng gói PostgreSQL thành một tệp thực thi duy nhất với thư mục dữ liệu cục bộ, không cần cấu hình máy chủ phức tạp. _(Hacker News · ▲ 301 điểm · 💬 47 bình luận)_
- **[What Changes When You Upgrade from PostgreSQL 18 to 19](https://rishigoomar.com/postgresql-19-what-changes-when-you-upgrade-from-18)** — Khảo sát các thay đổi về hiệu năng và tính năng khi nâng cấp ứng dụng từ PostgreSQL 18 lên phiên bản 19. _(Hacker News · ▲ 136 điểm · 💬 74 bình luận)_
- **[Turning on Postgres logical replication without a restart](https://dev.to/alexgeorgiev17/turning-on-postgres-logical-replication-without-a-restart-4b35)** — Tính năng mới trong PostgreSQL 19 cho phép bật replication logic mà không cần khởi động lại máy chủ. _(DEV · ❤️ 12 lượt thích)_
- **[I killed a SQLite writer mid-commit to see what would survive](https://dev.to/alexgeorgiev17/i-killed-a-sqlite-writer-mid-commit-to-see-what-would-survive-b38)** — Thực nghiệm kiểm tra độ bền dữ liệu của SQLite ở chế độ WAL khi tiến trình ghi bị ngắt quãng đột ngột. _(DEV · ❤️ 7 lượt thích)_

### 🐳 Container, CI/CD & hạ tầng

- **[Tabernetes: A Kubernetes cluster whose nodes are browser tabs](https://tabernet.es/)** — Dự án thử nghiệm biến các thẻ trình duyệt thành các node trong cụm Kubernetes nhỏ gọn. _(Hacker News · ▲ 226 điểm · 💬 75 bình luận)_
- **[git bisect doesn't work on lockfiles — so I built whichdep](https://dev.to/devel0mer/git-bisect-doesnt-work-on-lockfiles-so-i-built-whichdep-4d37)** — Giới thiệu công cụ dòng lệnh giúp tìm nguyên nhân thay đổi dependency khi git bisect không hỗ trợ tệp khóa. _(DEV · ❤️ 14 lượt thích)_
- **[I planted 7 bugs in my Terraform for local LLMs to find. The best find was one I didn't plant.](https://dev.to/aws-builders/i-planted-7-bugs-in-my-terraform-for-local-llms-to-find-the-best-find-was-one-i-didnt-plant-4hdk)** — Bài viết chia sẻ trải nghiệm sử dụng AI để kiểm tra mã nguồn Terraform và phát hiện các lỗ hổng phân quyền IAM tiềm ẩn. _(DEV · ❤️ 6 lượt thích)_
- **[\[Kalamos Development\] Auto-Update Lessons: Private Key Isolation, Build-Signing Separation, Key Rotation, and CI Queuing](https://dev.to/gde/kalamos-development-auto-update-lessons-private-key-isolation-build-signing-separation-key-4g)** — Tổng hợp kinh nghiệm phát triển tính năng tự động cập nhật phần mềm, tập trung vào bảo mật khóa riêng tư và quy trình CI. _(DEV · ❤️ 3 lượt thích)_

### 🔭 Kiến trúc & observability

- **[alemarrulli-svg/jet-reports-skill](https://github.com/alemarrulli-svg/jet-reports-skill)** — Plugin AI chuyển đổi đặc tả báo cáo YAML thành bảng tính Excel sẵn sàng chạy cho các hệ thống doanh nghiệp. _(GitHub · ⭐ 215 · HTML · repo mới)_
- **[Grafana 12.4.16, 13.0.14, 13.1.11, 13.2.7 and 13.3.2 (multiple CVEs)](https://grafana.com/grafana/download)** — Cảnh báo các bản vá bảo mật quan trọng cho nhiều phiên bản Grafana để khắc phục các lỗ hổng CVE mới. _(Hacker News · ▲ 160 điểm · 💬 27 bình luận)_
- **[I Built Projects Before I Learned System Design. Here's What Changed.](https://dev.to/sneha_kumari/i-built-projects-before-i-learned-system-design-heres-what-changed-3dha)** — Góc nhìn thực tế về cách việc xây dựng các dự án đơn lẻ giúp định hình tư duy thiết kế hệ thống tổng thể. _(DEV · ❤️ 7 lượt thích)_
- **[The Evolution of etcd Storage: A Distributed /etc in RAM (v0.1 - v0.4)](https://dev.to/frosnerd/the-evolution-of-etcd-storage-a-distributed-etc-in-ram-v01-v04-3d3o)** — Lịch sử phát triển các phiên bản etcd đầu tiên từ cây thư mục lưu trên RAM đến cơ chế đồng thuận phân tán. _(DEV · ❤️ 1 lượt thích)_

### 🛡️ Bảo mật & xác thực

- **[JWT Says ‘Admin’. Should Your API Believe It?](https://dev.to/hadil/jwt-says-admin-should-your-api-believe-it-4m4m)** — Cảnh báo về việc tin tưởng tuyệt đối vào thông tin phân quyền vai trò bên trong JWT mà không kiểm tra xác thực tại API. _(DEV · ❤️ 102 lượt thích)_
- **[I Know It's You, But I Can't Prove It](https://dev.to/codingwithjiro/i-know-its-you-but-i-cant-prove-it-39i2)** — Thảo luận về các thách thức kỹ thuật trong việc xác thực danh tính người dùng một cách chính xác trong ứng dụng web. _(DEV · ❤️ 36 lượt thích)_
- **[CVE-Harta: Autonomous Vulnerability Remediation](https://dev.to/kitarp29/cve-harta-autonomous-vulnerability-remediation-5e1h)** — Dự án tự động hóa khắc phục lỗ hổng bảo mật nhằm giải quyết số lượng lớn CVE phát sinh trong hệ thống hiện đại. _(DEV · ❤️ 9 lượt thích)_
- **[Testing Shirudo on AWS to Mitigate a Linux Kernel Vulnerability Without Rebooting](https://dev.to/aws-builders/testing-shirudo-on-aws-to-mitigate-a-linux-kernel-vulnerability-without-rebooting-76e)** — Thử nghiệm giải pháp giảm thiểu lỗ hổng nhân Linux trên môi trường AWS mà không cần khởi động lại hệ thống. _(DEV · ❤️ 8 lượt thích)_

### 🤖 AI cho backend developer

- **[LLM agents work for their parent companies, not for you](https://michaelharley.net/posts/2026/11/01/llm-agents-work-for-their-parent-companies-not-for-you/)** — Góc nhìn phản biện về cách các tác nhân AI phục vụ lợi ích của công ty phát triển hơn là người dùng cuối. _(Hacker News · ▲ 1.0k điểm · 💬 417 bình luận)_
- **[jackulau/coding.sh](https://github.com/jackulau/coding.sh)** — Công cụ mã nguồn mở giúp ghi lại hoạt động của các AI agent trực tiếp trên máy cá nhân để kiểm tra chi phí và hiệu suất. _(GitHub · ⭐ 316 · TypeScript · repo mới)_
- **[I built an LLM where Gemini 4 wrote the initial weights as code](https://weights-as-code.pages.dev/)** — Nghiên cứu về phương pháp lập trình không gian trọng số, nơi một LLM viết mã khởi tạo bảng thống kê cho mô hình ngôn ngữ. _(Hacker News · ▲ 499 điểm · 💬 166 bình luận)_
- **[Google Will Make AI Agents Use Its MCP Servers. The Gmail One Can't Send Email](https://techstackups.com/articles/google-workspace-ai-agents-mcp/)** — Phân tích về các máy chủ MCP của Google Workspace và những hạn chế về quyền gửi email thông qua API tiêu chuẩn. _(Hacker News · ▲ 427 điểm · 💬 340 bình luận)_

## ✅ Việc nên làm tuần này

- [ ] 🤖 Thử với **INK-Q/agy-fast**: Thêm một endpoint tìm kiếm ngữ nghĩa (pgvector) hoặc một MCP server nhỏ vào project.
- [ ] 🗄️ Thử với **liustack/sqlite**: Thử chạy lại vài truy vấn JOIN/GROUP BY quen thuộc trên công cụ này và so sánh kế hoạch truy vấn.
- [ ] 🐳 Thử với **Unkernel: Real Linux kernel, compiled to WebAssembly**: Viết Dockerfile + một workflow GitHub Actions cho project của bạn bằng công cụ này.
- [ ] 📚 Đọc thêm một bài trong chuyên mục [🔌 Backend](#/c/backend).

## ⚙️ Về bot này

Bot chạy tự động mỗi thứ Hai qua GitHub Actions (`.github/workflows/tech-radar.yml`), lấy dữ liệu từ GitHub, Hacker News và DEV, chấm điểm theo độ phổ biến và mức liên quan tới backend, mở từng link để đọc nội dung (README, release notes, bài viết — có tôn trọng robots.txt), rồi xuất bản thành bài blog này. Bài chỉ trích đoạn ngắn kèm link gốc. Bạn có thể đổi nguồn, từ khóa và chủ đề trong `scripts/tech-radar/config.mjs`.
