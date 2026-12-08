# Bản đồ bệnh viện · MMH Hospital Intel

App: https://manimedicalhanoi.github.io/territory-data-portal/

Tin tức, hồ sơ (giới thiệu, sơ đồ tổ chức, chức năng và kỹ thuật từng khoa), key stakeholder & KOL, thông tin đấu thầu & mua sắm của bệnh viện khách hàng MMH.

- Kho này KHÔNG chứa dữ liệu bệnh viện. App tải dữ liệu từ Training Hub (`hsData`) sau khi đăng nhập email công ty (@manimedicalhanoi.com / @mani.inc).
- Mã gốc ở kho riêng tư `mmh-backend` ▸ `apps/hosp-portal/` (cùng bộ đọc website `tools/hosp/`). Sửa ở đó rồi chép sang đây; đổi file ⇒ tăng `?v=` trong index.html và `V` trong sw.js.
