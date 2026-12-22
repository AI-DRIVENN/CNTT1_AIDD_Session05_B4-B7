# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Kiểm tra file `.agents/rules/conventions.md` và đối chiếu màn hình "Lịch của tôi" (`src/MyBookings.jsx`, `src/styles.css`), tìm nguyên nhân rule không được áp dụng tự động, sau đó sửa cả rule và code. | Xác định thiếu frontmatter `trigger: always_on` trong `.agents/rules/conventions.md`, đối chiếu 5 mục (lệch 3 mục: dạng ngày, dạng giờ, hủy lịch dùng `window.confirm`), đã sửa `.agents/rules/conventions.md`, `src/MyBookings.jsx`, tạo `answers.md` và `ai-log.md`. | Đọc lại `conventions.md`, `MyBookings.jsx`, `answers.md`; mở hội thoại mới hỏi agent đang thấy quy tắc nào và giao sửa màn hình không dán quy ước; chụp ảnh lưu vào `evidence/`. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Ban đầu màn hình "Lịch của tôi" hiển thị ngày dạng `YYYY-MM-DD`, giờ dạng `09:00 - 10:00`, và dùng `window.confirm()` khi hủy lịch dù dự án đã có `.agents/rules/conventions.md`.
- Phát hiện bằng cách nào: Đối chiếu trực tiếp `src/MyBookings.jsx` với `.agents/rules/conventions.md` và kiểm tra tài liệu Rules của Antigravity.
- Đã xử lý và kiểm lại ra sao: Thêm `trigger: always_on` vào `.agents/rules/conventions.md` và sửa `src/MyBookings.jsx` để định dạng ngày `"Thứ Hai, 14/12"`, giờ `"09:00–10:00"`, và xác nhận hủy ngay trên thẻ bằng nút `"Chắc chắn hủy"`.
