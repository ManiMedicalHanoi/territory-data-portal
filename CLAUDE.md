# territory-data-portal — Bản đồ bệnh viện (MMH Hospital Intel)

Kho CÔNG KHAI, GitHub Pages từ `main`. Người dùng là nhân sự MANI Medical Hanoi — trả lời bằng tiếng Việt.
- Mã gốc: `mmh-backend ▸ apps/hosp-portal/` (riêng tư). Sửa ở đó, chép sang đây. Tài liệu: `mmh-backend ▸ docs/hosp-intel/README.md`.
- KHÔNG đưa dữ liệu bệnh viện, danh bạ bác sĩ, bài viết, khoá vào kho này. Dữ liệu chỉ tải qua Training Hub `hsData` khi đã đăng nhập.
- Đổi file ⇒ tăng `?v=` trong index.html và `V` trong sw.js.
- Thư mục `radar/` = app **MMH Market Radar** (mã gốc `mmh-backend ▸ apps/market-radar/`). Dữ liệu chỉ tải qua Training Hub `hsData kind=mr` khi đã đăng nhập; ở đây chỉ có index.html + ảnh sản phẩm.
- Thêm thư mục / file mới ⇒ thêm vào lệnh `cp -r` trong `.github/workflows/pages.yml` (workflow chỉ xuất bản danh sách cố định — 10/12/2026 radar/ từng bị 404 vì thiếu).
- Thư mục `so-viec/` = app **Sổ việc Claude** (11/12/2026, mã gốc `mmh-backend ▸ apps/claude-log/`, tài liệu `mmh-backend ▸ docs/worklog.md`): các việc đang làm trên mọi tài khoản Claude.
  Dữ liệu chỉ tải qua Training Hub `wlData` khi đã đăng nhập (chỉ Admin); ở đây chỉ có index.html + manifest + sw.js + biểu tượng.
