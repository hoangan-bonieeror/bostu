---
title: "Tech Radar 29/12 · tuần 53/2026"
summary: "Nổi bật: rustyardorg/rustyard, Bndrwe/bob, mirabase/mirabase"
date: 2026-12-29
category: tech-radar
tags: [tech-radar, api, ai-backend, testing]
type: radar
cover: "content/covers/tech-radar-2026-12-29.svg"
author: "Tech Radar Bot"
---

> [!NOTE]
> 🤖 Bài viết được **Tech Radar Bot** tổng hợp tự động ngày 29/12/2026 từ GitHub (17), GitHub Releases (4), Hacker News (4), DEV Community (8). Mỗi mục được xếp theo chủ đề và liên kết tới chuyên mục tương ứng trên blog.

Radar tuần này làm nổi bật sự dịch chuyển mạnh mẽ của hạ tầng backend sang hỗ trợ AI agent, từ các hệ thống quản lý context và cơ sở dữ liệu chuyên dụng đến tích hợp giao thức MCP trong framework API. Bên cạnh đó, các công cụ kiểm thử hiệu năng cao không phụ thuộc Chromium và các cảnh báo an ninh xoay quanh việc kiểm toán và prompt injection cũng là những điểm đáng chú ý.

## 📊 Toàn cảnh tuần này

```mermaid
pie showData
    title Số mục theo chủ đề
    "API & giao tiếp dịch vụ" : 8
    "AI cho backend developer" : 6
    "Bảo mật & xác thực" : 5
    "Database & dữ liệu" : 5
    "Container, CI/CD & hạ tầng" : 4
    "Kiến trúc & observability" : 4
    "Kiểm thử & chất lượng" : 1
```

| Chủ đề | Số mục | Chuyên mục liên quan |
|---|---:|---|
| 🔌 API & giao tiếp dịch vụ | 8 | [🔌 Backend](#/c/backend) |
| 🤖 AI cho backend developer | 6 | [🔌 Backend](#/c/backend) |
| 🛡️ Bảo mật & xác thực | 5 | [🔌 Backend](#/c/backend) |
| 🗄️ Database & dữ liệu | 5 | [🗄️ Thiết kế database](#/c/database) |
| 🐳 Container, CI/CD & hạ tầng | 4 | [🚀 CI/CD & DevOps](#/c/cicd) |
| 🔭 Kiến trúc & observability | 4 | [🏗️ Thiết kế hệ thống](#/c/system-design) |
| 🧪 Kiểm thử & chất lượng | 1 | [🚀 CI/CD & DevOps](#/c/cicd) |

## 🔥 Top 5 đáng chú ý

### 1. rustyardorg/rustyard

**GitHub** · ⭐ 1.9k · Rust · repo mới · 🔌 API & giao tiếp dịch vụ · 📅 2026-12-14 · ⏱ ~2 phút đọc bài gốc

![rustyardorg/rustyard](https://opengraph.githubassets.com/1/rustyardorg/rustyard "GitHub")

Rustyard là chợ ứng dụng mã nguồn mở và trình quản lý gói cho các phần mềm viết bằng Rust, hỗ trợ cả REST API mở và MCP server cho AI agent. Công cụ này hữu ích cho lập trình viên backend khi muốn tự động hóa cài đặt các công cụ CLI tĩnh tối ưu trên hệ thống và container mà không cần phụ thuộc vào môi trường đồ họa.

**📌 Điểm chính**

- Cung cấp REST API công khai và JSON không cần token truy cập hay đăng ký tài khoản.
- Bản CLI chạy độc lập bằng file thực thi tĩnh trên Linux và Alpine, không phụ thuộc thư viện đồ họa.
- Tích hợp giao thức MCP cho phép các tác tử AI tra cứu và cài đặt phần mềm trực tiếp.

> [!TIP]
> **Vì sao nên quan tâm:** API là "mặt tiền" của backend — công cụ mới thường giúp viết API nhanh hơn, an toàn kiểu dữ liệu hơn.

[Xem chi tiết →](https://github.com/rustyardorg/rustyard)

### 2. Bndrwe/bob

**GitHub** · ⭐ 4.6k · Python · repo mới · 🤖 AI cho backend developer · 📅 2026-12-18 · ⏱ ~6 phút đọc bài gốc

![Bndrwe/bob](https://opengraph.githubassets.com/1/Bndrwe/bob "GitHub")

Bob là công cụ dựng hình và ánh sáng 3D dạng một file nhị phân độc lập không phụ thuộc, được thiết kế chuyên biệt cho AI agent điều khiển qua mã kịch bản. Backend developer xây dựng các dịch vụ sinh tài sản 3D có thể tận dụng engine này để tích hợp nhanh vào pipeline qua MCP mà không cần cài đặt đồ sộ như Blender.

**📌 Điểm chính**

- Phân phối dưới dạng một file nhị phân duy nhất, hỗ trợ Linux, Windows và macOS không cần cài phụ thuộc.
- Phản hồi các thông số hình học tức thì giúp AI agent tự phát hiện và sửa lỗi mô hình.
- Xuất đa dạng định dạng như GLB, STL, PNG và video, đi kèm khả năng xem trước trực tiếp trên web.

> [!TIP]
> **Vì sao nên quan tâm:** Backend hiện đại ngày càng phải tích hợp LLM, vector search và agent — đây là kỹ năng đang được tuyển nhiều.

[Xem chi tiết →](https://github.com/Bndrwe/bob)

### 3. mirabase/mirabase

**GitHub** · ⭐ 2.0k · TypeScript · repo mới · 🤖 AI cho backend developer · 📅 2026-12-07 · ⏱ ~25 phút đọc bài gốc

![mirabase/mirabase](https://opengraph.githubassets.com/1/mirabase/mirabase "GitHub")

Mirabase là hệ thống quản lý bộ nhớ và ngữ cảnh mã nguồn mở cho AI agent, cung cấp API và SDK để đồng bộ hóa tài liệu đã lập chỉ mục theo thời gian thực. Đối với backend developer, đây là giải pháp giúp kiểm soát ngân sách token chặt chẽ và theo dõi trích dẫn chính xác cho các dịch vụ LLM phức tạp.

**📌 Điểm chính**

- Context Compiler trích xuất dữ liệu có trích dẫn nguồn cụ thể trong giới hạn token được chỉ định.
- Cắt giảm 82% token đầu vào trong khi vẫn giữ 96% độ chính xác ngữ cảnh trên tập dữ liệu kiểm thử.
- Tự động cập nhật bộ nhớ nền khi các file nguồn liên kết có sự thay đổi nội dung.

> [!TIP]
> **Vì sao nên quan tâm:** Backend hiện đại ngày càng phải tích hợp LLM, vector search và agent — đây là kỹ năng đang được tuyển nhiều.

[Xem chi tiết →](https://github.com/mirabase/mirabase)

### 4. context-dot-dev/blood-browser

**GitHub** · ⭐ 4.3k · JavaScript · repo mới · 🧪 Kiểm thử & chất lượng · 📅 2026-12-25 · ⏱ ~2 phút đọc bài gốc

![context-dot-dev/blood-browser](https://opengraph.githubassets.com/1/context-dot-dev/blood-browser "GitHub")

Blood Browser là trình duyệt headless dung lượng nhỏ viết bằng ngôn ngữ Blood, hoạt động hoàn toàn độc lập mà không cần Chromium. Đây là công cụ hữu ích cho backend developer khi xây dựng pipeline thu thập dữ liệu web, tự động hóa kiểm thử giao diện với mức tiêu hao bộ nhớ RAM cực thấp so với Chrome truyền thống.

**📌 Điểm chính**

- Đóng gói hoàn chỉnh trong một file nhị phân 26 MB, không cần tải driver hay Chromium riêng.
- Tương thích ngược với các kịch bản kiểm thử viết bằng Playwright, Puppeteer và Selenium.
- Thực thi tác vụ crawl gần một nghìn trang web với mức chiếm dụng RAM chỉ 29 MB.

> [!TIP]
> **Vì sao nên quan tâm:** Công cụ kiểm thử tốt giúp bạn refactor và deploy mà không sợ làm hỏng hệ thống.

[Xem chi tiết →](https://github.com/context-dot-dev/blood-browser)

### 5. Claude won't finish an XSS audit on my own website without “Defense Access”

**Hacker News** · ▲ 1.8k điểm · 💬 530 bình luận · 🛡️ Bảo mật & xác thực · 📅 2026-12-22 · ⏱ ~1 phút đọc bài gốc

![Claude won't finish an XSS audit on my own website without “Defense Access”](https://cdn.comentr.com/0150CPNGZR000000000C0MENTR/media/content_image/v1/42b92f4df503695e83c2046ac09566a3631b23db4276c2da5c6fb2dbefc01442.0H5NSXXKV3874VHFJTTPR4B631/p1-s4012x736/w1080.webp "comentr.com")

Một lập trình viên chia sẻ trải nghiệm bị từ chối khi dùng Claude để quét lỗ hổng XSS trên chính trang web của mình vì thiếu tài khoản phân quyền phòng thủ. Vấn đề này nhắc nhở các kỹ sư backend về những rào cản chính sách kiểm duyệt an ninh của các nền tảng LLM thương mại khi thực hiện pentest tự động.

**📌 Điểm chính**

- Claude từ chối hoàn thành tác vụ đánh giá XSS nếu tài khoản chưa được cấp quyền Defense Access.
- Quy trình xin phê duyệt yêu cầu quét khuôn mặt và xác minh giấy tờ tùy thân của người dùng.
- Điều khoản bắt buộc quy định nhân sự phải rà soát kết quả đầu ra trước khi chuyển cho khách hàng.

> [!TIP]
> **Vì sao nên quan tâm:** Một lỗ hổng có thể xóa sạch mọi công sức — cập nhật kiến thức bảo mật là việc phải làm định kỳ.

[Xem chi tiết →](https://www.comentr.com/aiml/01MAE52ZVHW781P059B8JC3B27) · [Thảo luận trên HN](https://news.ycombinator.com/item?id=51002442)

## 🚀 Bản phát hành mới của công cụ quen thuộc

| Công cụ | Phiên bản | Ngày | Ghi chú |
|---|---|---|---|
| [fastapi/fastapi](https://github.com/fastapi/fastapi/releases/tag/0.170.1) | `0.170.1` | 2026-12-28 | FastAPI ra mắt bản cập nhật 0.170.1 bổ sung bộ kỹ năng AI chính thức và sửa lỗi tính toán Content-Length cho mã phản hồi HTTP 205. Lập trình viên backend nên cập nhật… |
| [nestjs/nest](https://github.com/nestjs/nest/releases/tag/v12.7.6) | `v12.7.6` | 2026-12-22 | Bản phát hành NestJS v12.7.6 cập nhật thư viện ws lên phiên bản 8.23.4 nhằm khắc phục hai lỗ hổng từ chối dịch vụ (DoS) liên quan đến WebSocket. Đây là bản vá an ninh… |
| [honojs/hono](https://github.com/honojs/hono/releases/tag/v5.0.6) | `v5.0.6` | 2026-12-26 | Hono v5.0.6 tập trung sửa các lỗi liên quan đến việc duy trì mã HTTP status khi phản hồi lỗi có JSON sai định dạng và đảm bảo body stream không bị ngắt giữa chừng qua… |
| [prisma/prisma](https://github.com/prisma/orm/releases/tag/v8.0.1) | `v8.0.1` | 2026-12-22 | Prisma 8 chính thức phát hành bản ổn định 8.0.1 với việc tinh chỉnh cấu hình các gói phụ thuộc bên trong package.json. Các kỹ sư backend phụ trách tầng dữ liệu cần lưu… |

## 🧭 Theo chủ đề

### 🔌 API & giao tiếp dịch vụ

- **[ankitro5s6392/bruno](https://github.com/ankitro5s6392/bruno)** — Bruno là công cụ client kiểm thử API hoạt động trực tiếp trên máy cục bộ với định dạng lưu trữ bộ sưu tập request theo file text thân thiện với Git. Đây là giải pháp thay thế phù hợp cho các nhóm backend muốn đồng bộ hóa kịch bản test API ngay bên trong source code mà không phụ thuộc vào đám mây. _(GitHub · ⭐ 670 · Rust · repo mới)_
- **[firehillsnow/strongdm](https://github.com/firehillsnow/strongdm)** — StrongDM cung cấp nền tảng quản lý truy cập cơ sở dữ liệu và máy chủ thông qua một cổng proxy tập trung nhằm loại bỏ việc lưu trữ thông tin xác thực trên máy trạm. Giải pháp này giúp các kỹ sư hạ tầng backend thắt chặt an ninh kết nối mạng nội bộ và kiểm soát phân quyền hệ thống chặt chẽ hơn. _(GitHub · ⭐ 660 · Rust · repo mới)_
- **[FastAPI now supports MCP (powered by FastMCP)](https://fastapi.tiangolo.com/tutorial/mcp/)** — FastAPI hiện đã hỗ trợ tích hợp giao thức Model Context Protocol (MCP) thông qua gói mở rộng FastMCP. Tính năng này cho phép lập trình viên backend dễ dàng biến các hàm logic xử lý hoặc truy vấn nghiệp vụ thành các công cụ an toàn để các trợ lý AI trực tiếp sử dụng. _(Hacker News · ▲ 193 điểm · 💬 44 bình luận)_
- **[AuraBeat: A Desktop Music Studio Where Your Own Body Is the Instrument🎼](https://dev.to/sarvesh_3bcf0f427a27e1849/my-heartbeat-made-a-trap-beat-so-i-turned-my-webcam-into-a-music-studio-1oac)** — AuraBeat là ứng dụng desktop xử lý tín hiệu sinh trắc học theo thời gian thực từ webcam để chuyển đổi thành âm nhạc thông qua Web Audio và TypeScript. Bài viết mang lại cảm hứng cho các kỹ sư backend về cách xử lý luồng dữ liệu liên tục và tương tác với các SDK phần cứng. _(DEV · ❤️ 6 lượt thích)_

### 🗄️ Database & dữ liệu

- **[future-agi/trajectdb](https://github.com/future-agi/trajectdb)** — TrajectDB là hệ quản trị cơ sở dữ liệu quy mô lớn viết bằng Rust dành riêng cho việc lưu trữ dấu vết thực thi, bộ nhớ và telemetry của các AI agent. Đối với backend developer chuyên về AI, đây là giải pháp hợp nhất việc truy vấn vector, log và dữ liệu quan sát chỉ qua một ngôn ngữ SQL mở rộng. _(GitHub · ⭐ 291 · Rust · repo mới)_
- **[My SQL Query Took 121ms. Why Did Node.js Take 1,465ms?](https://dev.to/taqui/my-sql-query-took-121ms-why-did-nodejs-take-1465ms-23l9)** — Bài viết mổ xẻ nguyên nhân câu truy vấn SQL chỉ mất 121ms nhưng ứng dụng Node.js lại mất hơn 1.4 giây để xử lý do tình trạng nghẽn hàng đợi kết nối (connection pool exhaustion). Đây là bài học kinh nghiệm quan trọng về thiết kế hệ thống và cấu hình pool kích thước cơ sở dữ liệu cho các backend developer. _(DEV · ❤️ 20 lượt thích)_
- **[SQL JOINs Explained Visually: INNER, LEFT, RIGHT, FULL & CROSS](https://dev.to/visualeaf/sql-joins-explained-visually-inner-left-right-full-cross-22cj)** — Bài hướng dẫn trực quan hóa nguyên lý hoạt động của các phép JOIN trong SQL bao gồm INNER, LEFT, RIGHT, FULL và CROSS JOIN trên các bảng dữ liệu thực tế. Đây là tài liệu nền tảng củng cố kiến thức thiết kế cơ sở dữ liệu và tối ưu hóa truy vấn cho lập trình viên backend. _(DEV · ❤️ 7 lượt thích)_
- **[Building a Zero-Dependency Learned Index in Rust (0.5.0)](https://dev.to/gilnett/building-a-zero-dependency-learned-index-in-rust-050-jk3)** — Dự án phát triển thư viện chỉ mục dựa trên mô hình học máy (Learned Index) viết bằng Rust phiên bản 0.5.0 không phụ thuộc thư viện ngoài. Nghiên cứu này đem lại góc nhìn mới cho các kỹ sư backend về cấu trúc dữ liệu lưu trữ thế hệ mới nhằm tối ưu hóa tra cứu trong database. _(DEV · ❤️ 5 lượt thích)_

### 🐳 Container, CI/CD & hạ tầng

- **[Simpler, Faster, Alternative to Nix](https://namios.dev/#)** — Nami là trình quản lý gói khai báo viết bằng Rust hoạt động trên cả Linux và macOS, kết hợp nguồn gói từ nixpkgs, Homebrew và Flathub mà không cần cài đặt hệ sinh thái Nix. Công cụ này giúp đơn giản hóa việc quản lý môi trường và tệp cấu hình cho lập trình viên hạ tầng. _(Hacker News · ▲ 369 điểm · 💬 208 bình luận)_
- **[brunnojob/stackatlas](https://github.com/brunnojob/stackatlas)** — StackAtlas là công cụ điều khiển cục bộ hỗ trợ theo dõi tiến độ dự án, cơ sở dữ liệu, dịch vụ phụ thuộc và chi phí dịch vụ thông qua IndexedDB trên trình duyệt. Lập trình viên backend có thể sử dụng công cụ này để giảm chi phí chuyển đổi ngữ cảnh giữa nhiều dự án và môi trường local khác nhau. _(GitHub · ⭐ 230 · TypeScript · repo mới)_
- **[boracomet/gocker](https://github.com/boracomet/gocker)** — Gocker là một phần mềm quản lý máy chủ và ứng dụng nhỏ gọn viết bằng Go, tối ưu hóa mức tiêu thụ tài nguyên máy chủ so với các giải pháp quản lý Docker giao diện web khác. Đây là phương án triển khai hạ tầng tự host đáng cân nhắc cho các backend developer muốn tiết kiệm RAM. _(GitHub · ⭐ 316 · Go · repo mới)_
- **[The 30 seconds Compose made me wait for an already-fine container](https://dev.to/alexgeorgiev17/the-30-seconds-compose-made-me-wait-for-an-already-fine-container-42e3)** — Bài viết chia sẻ sự cố cấu hình Docker Compose khi cơ chế healthcheck làm ứng dụng bị trễ khởi động tới 30 giây dù dịch vụ phụ thuộc đã sẵn sàng. Đây là kinh nghiệm hữu ích cho backend developer khi thiết lập kiểm tra trạng thái container và tối ưu hóa thời gian chạy CI/CD. _(DEV · ❤️ 19 lượt thích)_

### 🔭 Kiến trúc & observability

- **[Gloriagroup/prometheus-prompts](https://github.com/Gloriagroup/prometheus-prompts)** — Prometheus Prompts là thư viện mẫu prompt có cấu trúc và phiên bản hóa, hỗ trợ thay thế biến cho các kịch bản backend và truy vấn SQL tự động. Công cụ này hỗ trợ các kỹ sư AI-backend chuẩn hóa các chuỗi xử lý và kiểm soát chất lượng sinh mã trong pipeline nội bộ. _(GitHub · ⭐ 475 · Rust · repo mới)_
- **[julia-cox/openllmetry](https://github.com/julia-cox/openllmetry)** — Openllmetry là bộ công cụ thu thập trace, metric và log tuân chuẩn OpenTelemetry dành riêng cho các ứng dụng và trợ lý LLM. Backend developer có thể tích hợp thư viện này để giám sát thời gian xử lý, phát hiện các đoạn trễ và kiểm soát chi phí token trên hạ tầng observability hiện có. _(GitHub · ⭐ 467 · Rust · repo mới)_
- **[Nairgalih2000/langfuse](https://github.com/Nairgalih2000/langfuse)** — Langfuse là nền tảng mã nguồn mở chuyên về khả năng quan sát (observability), cho phép ghi nhận vết prompt và đánh giá phản hồi của mô hình AI theo thời gian thực. Đối với lập trình viên backend, công cụ này giúp phân tích nguyên nhân gốc rễ của các lỗi logic và phản hồi sai lệch trong production. _(GitHub · ⭐ 476 · Rust · repo mới)_
- **[chauh332/mlflow-tracing](https://github.com/chauh332/mlflow-tracing)** — Mlflow Tracing cung cấp thư viện giám sát chi tiết các bước thực thi, dữ liệu đầu vào và công cụ gọi của các agent AI và pipeline RAG. Công cụ này hỗ trợ đắc lực cho các kỹ sư backend trong việc gỡ lỗi logic đa bước mà không cần chèn các câu lệnh in log thủ công. _(GitHub · ⭐ 468 · Rust · repo mới)_

### 🛡️ Bảo mật & xác thực

- **[OpenWrt 25.12.7 fixes critical vulnerability](https://lwn.net/Articles/1115634/)** — OpenWrt phát hành bản 25.12.7 vá lỗ hổng nghiêm trọng trên máy chủ web uHTTPd cho phép kẻ tấn công thực thi lệnh với quyền root mà không cần xác thực. Các kỹ sư backend quản lý mạng nội bộ hoặc thiết bị gateway nên cập nhật ngay để bảo vệ chu vi hạ tầng mạng. _(Hacker News · ▲ 181 điểm · 💬 95 bình luận)_
- **[Your AI Gift Agent Trusts the Product Page. That's the Vulnerability.](https://dev.to/johnnylemonny/your-ai-gift-agent-trusts-the-product-page-thats-the-vulnerability-5f0o)** — Bài viết phân tích lỗ hổng bảo mật khi AI agent tự động đọc các thẻ HTML bị ẩn (display:none) chứa chỉ thị độc hại trên trang web mua sắm để tiêm lệnh ngoài ý muốn. Đây là lời cảnh báo thiết thực cho backend developer khi xây dựng bộ lọc và ranh giới tin cậy cho dữ liệu trích xuất từ web. _(DEV · ❤️ 46 lượt thích)_
- **[When Encryption Isn't Enough: The Pillars of Cryptographic Security](https://dev.to/necoz/the-pillars-of-cryptographic-security-cm6)** — Bài viết thảo luận về việc mã hóa dữ liệu chỉ là một phần của bảo mật, nhấn mạnh tầm quan trọng của tính toàn vẹn thông điệp và xác thực danh tính. Đây là tài liệu tổng hợp bổ ích cho backend developer nhằm nâng cao nhận thức về an ninh dữ liệu toàn diện thay vì chỉ phụ thuộc vào việc mã hóa đường truyền. _(DEV · ❤️ 16 lượt thích)_
- **[A gift skill tried to take 12 family secrets. I gave my agent tickets.](https://dev.to/gracelee087/a-gift-skill-tried-to-take-12-family-secrets-i-gave-my-agent-tickets-590)** — Tác giả chia sẻ giải pháp Clamp giúp bảo vệ dữ liệu nhạy cảm bằng cách cấp phát các thẻ đại diện (ticket) thay vì chuyển giao trực tiếp secret thật cho AI agent. Đây là mẫu thiết kế bảo mật có giá trị cho backend developer khi tích hợp các plugin LLM bên thứ ba vào hệ thống. _(DEV · ❤️ 19 lượt thích)_

### 🤖 AI cho backend developer

- **[NVlabs/nanolize](https://github.com/NVlabs/nanolize)** — Dự án Nanolize từ NVlabs công bố số liệu thống kê chi tiết về token, chi phí mô hình và giờ xử lý GPU phục vụ cho pipeline tạo video từ code. Thông tin này giúp backend developer có cái nhìn thực tế về chi phí vận hành và tài nguyên tính toán khi triển khai các dịch vụ sinh nội dung đa phương tiện. _(GitHub · ⭐ 4.3k · Python · repo mới)_
- **[rawilliams486/langfuse-evals](https://github.com/rawilliams486/langfuse-evals)** — Langfuse Evals cung cấp công cụ tự động hóa việc chấm điểm prompt, so sánh các phiên bản và kiểm thử trên các bộ dữ liệu cố định trước khi release. Đối với backend developer, công cụ này giúp thiết lập quy trình kiểm thử hồi quy (regression testing) vững chắc cho các tính năng liên quan đến LLM. _(GitHub · ⭐ 471 · Rust · repo mới)_
- **[agentrail-co/agentrail](https://github.com/agentrail-co/agentrail)** — Agentrail là nền tảng nguồn mở cung cấp bộ công cụ CLI và SDK nhằm kiểm thử và đánh giá trải nghiệm của AI agent khi tương tác với API và tài liệu sản phẩm. Đây là công cụ hữu ích cho backend developer phát hiện sớm các điểm nghẽn hay sai lệch schema khiến agent bị gián đoạn hoạt động. _(GitHub · ⭐ 497 · TypeScript · repo mới)_
- **[OldDat4Bird05/langsmith](https://github.com/OldDat4Bird05/langsmith)** — Langsmith là nền tảng quản lý dấu vết thực thi LLM, quản lý dataset và thu thập phản hồi người dùng cho các chuỗi xử lý phức tạp. Lập trình viên backend có thể tận dụng cây phân nhánh span để bóc tách chính xác nguyên nhân khiến các bước gọi công cụ của agent bị lỗi trong production. _(GitHub · ⭐ 477 · Rust · repo mới)_

## ✅ Việc nên làm tuần này

- [ ] 🔌 Thử với **rustyardorg/rustyard**: Dựng thử một endpoint CRUD nhỏ bằng công cụ này và so sánh với cách bạn đang làm.
- [ ] 🤖 Thử với **Bndrwe/bob**: Thêm một endpoint tìm kiếm ngữ nghĩa (pgvector) hoặc một MCP server nhỏ vào project.
- [ ] 🧪 Thử với **context-dot-dev/blood-browser**: Viết 3 test cho một endpoint quan trọng bằng công cụ này.
- [ ] 🛡️ Thử với **Claude won't finish an XSS audit on my own website without “Defense Access”**: Rà lại project của bạn theo checklist OWASP và thử áp dụng một kỹ thuật trong bài.
- [ ] 📚 Đọc thêm một bài trong chuyên mục [🔌 Backend](#/c/backend).

## ⚙️ Về bot này

Bot chạy tự động mỗi thứ Hai qua GitHub Actions (`.github/workflows/tech-radar.yml`), lấy dữ liệu từ GitHub, Hacker News và DEV, chấm điểm theo độ phổ biến và mức liên quan tới backend, mở từng link để đọc nội dung (README, release notes, bài viết — có tôn trọng robots.txt), rồi xuất bản thành bài blog này. Bài chỉ trích đoạn ngắn kèm link gốc. Bạn có thể đổi nguồn, từ khóa và chủ đề trong `scripts/tech-radar/config.mjs`.
