# Báo cáo đối chiếu & sửa lỗi quy ước (`ex04/app`)

## 1. Bảng đối chiếu màn hình "Lịch của tôi" với `.agents/rules/conventions.md`

| STT | Điều cần kiểm | Đang thấy | Phải là | Bằng chứng |
|---|---|---|---|---|
| 1 | Dạng ngày | `2026-12-14` (`{booking.date}`) | `Thứ Hai, 14/12` | `src/MyBookings.jsx` / ảnh màn hình |
| 2 | Dạng giờ | `09:00 - 10:00` (dấu gạch nối `-` có khoảng trắng) | `09:00–10:00` (dấu en-dash `–`, không khoảng trắng) | `src/MyBookings.jsx` / ảnh màn hình |
| 3 | Hủy lịch | Dùng `window.confirm('Bạn có muốn hủy lịch này?')` | Xác nhận ngay trên thẻ bằng nút `"Chắc chắn hủy"`, không dùng `confirm()` | `src/MyBookings.jsx` / ảnh màn hình |
| 4 | Màu chính & bo góc nút | `#b3121b`, `border-radius: 8px` (đạt) | `#b3121b`, nút bo góc `8px` | `src/styles.css` |
| 5 | Hiển thị danh sách | Dùng thẻ `<article className="booking-card">` (đạt) | Danh sách hiển thị bằng thẻ, không dùng bảng | `src/MyBookings.jsx` |

## 2. Nguyên nhân gốc rễ ở file quy ước

File `.agents/rules/conventions.md` thiếu YAML frontmatter `trigger: always_on`:

```markdown
---
trigger: always_on
---
```

Theo cơ chế progressive disclosure của Antigravity, chỉ các rule có `trigger: always_on` (hoặc file `AGENTS.md` / `GEMINI.md` đứng độc lập ở thư mục gốc dự án) mới được nạp tự động vào mọi hội thoại mà không cần nhắc.

## 3. Cách sửa đã áp dụng

1. Thêm YAML frontmatter `trigger: always_on` vào đầu file `.agents/rules/conventions.md`.
2. Cập nhật `src/MyBookings.jsx`:
   - Thêm hàm `formatBookingDate(dateStr)` để hiển thị ngày dạng `"Thứ Hai, 14/12"`.
   - Đổi hiển thị khoảng giờ thành `{booking.startTime}–{booking.endTime}`.
   - Thay `window.confirm(...)` bằng xác nhận ngay trên thẻ: bấm `"Hủy lịch"` hiện nút `"Chắc chắn hủy"` và `"Giữ lại"`.
