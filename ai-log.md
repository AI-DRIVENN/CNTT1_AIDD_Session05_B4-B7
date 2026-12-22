# Nhật ký giao việc

## 1. Lời giao đã dùng

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
| 1 | Cùng agent soạn `AGENTS.md` tối đa 15 dòng từ code `starter-booking-app` và yêu cầu lễ tân (màn chỉ xem "Lịch theo phòng"). | Tạo `AGENTS.md` gồm 12 dòng (10 quy ước kiểm được), loại bỏ các chi tiết màu/bo góc vốn đã rõ trong `styles.css`. | Đếm số dòng và rà từng quy ước có thể bấm kiểm chứng trên giao diện/API. |
| 2 | Dựng màn "Lịch theo phòng" theo đúng `AGENTS.md` đã có trong dự án, giữ nguyên 3 màn cũ. | Tạo `src/RoomSchedule.jsx` và gắn tab `Lịch theo phòng` vào `src/main.jsx`; lập bảng đối chiếu vào `answers.md`. | Chạy `npm run server` + `npm run dev`, bấm chọn từng phòng, kiểm tra phòng trống, kiểm tra không có nút sửa/hủy, và mở lại 3 màn cũ. |

## 2. Một chỗ agent làm lệch hoặc làm thiếu

- Lệch gì: Không phát sinh lỗi logic hay lệch quy ước trên mã nguồn; tuy nhiên cần người dùng tự mở trình duyệt chụp ảnh màn hình thật lưu vào `evidence/`.
- Phát hiện bằng cách nào: Đối chiếu trực tiếp từng dòng trong `AGENTS.md` với `src/RoomSchedule.jsx` và `src/main.jsx`.
- Đã xử lý và kiểm lại ra sao: Ghi đầy đủ bảng đối chiếu 10/10 quy ước và bảng kiểm tra 3 màn cũ trong `answers.md`.
