# Báo cáo đối chiếu quy ước màn "Lịch theo phòng" (`ex07/app`)

## 1. Bảng đối chiếu từng dòng trong `AGENTS.md`

| STT | Quy ước trong `AGENTS.md` | Kết quả | Đã bấm / kiểm tra gì |
|---|---|---|---|
| 1 | Chọn phòng từ `<select>` danh sách `/api/rooms`; hiển thị lịch của phòng đó. | Đạt | Mở tab `Lịch theo phòng`, đổi option trong dropdown `Chọn phòng` và kiểm tra danh sách lịch cập nhật theo phòng. |
| 2 | Chỉ hiển thị lịch chưa hủy (`GET /api/bookings` đã lọc `cancelled_at IS NULL`). | Đạt | Kiểm tra `server/index.js` dòng `WHERE b.cancelled_at IS NULL` và hủy thử 1 lịch ở `Lịch của tôi` rồi quay lại `Lịch theo phòng` không còn thấy lịch đó. |
| 3 | Sắp xếp lịch tăng dần theo `date`, sau đó `startTime`. | Đạt | Kiểm tra API trả `ORDER BY b.date ASC, b.start_time ASC` và `RoomSchedule.jsx` sort theo `date`, rồi `startTime`. |
| 4 | Hiển thị bằng thẻ `.booking-card` trong `.booking-list`, không dùng `<table>`. | Đạt | Kiểm tra DOM/code `src/RoomSchedule.jsx`: dùng `<div className="booking-list">` và `<article className="booking-card">`. |
| 5 | Mỗi thẻ ghi tiêu đề (`title`), người đặt (`owner`), ngày giờ. | Đạt | Xem từng thẻ trên màn `Lịch theo phòng` hiển thị đủ `title`, `Người đặt: {owner}`, ngày giờ. |
| 6 | Định dạng ngày `Thứ Hai, 14/12`, giờ `09:00–10:00` (en-dash, không khoảng trắng). | Đạt | Kiểm tra hàm `formatDate()` và chuỗi `{booking.startTime}–{booking.endTime}` giống `MyBookings.jsx`. |
| 7 | Phòng không có lịch hiện `.empty-state`: `Phòng này chưa có lịch đặt nào.` | Đạt | Chọn phòng chưa có lịch đặt trong `<select>`, thấy khối `.empty-state` đúng lời nhắn. |
| 8 | Màn chỉ xem: không có nút sửa, đổi giờ hay hủy lịch. | Đạt | Quan sát toàn bộ thẻ trên màn `Lịch theo phòng`, không có nút `Đổi giờ`, `Hủy lịch` hay form sửa. |
| 9 | Thêm tab điều hướng `Lịch theo phòng` dùng class `.nav-btn` / `.nav-btn.active`. | Đạt | Bấm qua lại giữa 4 tab trên header, tab `Lịch theo phòng` đổi trạng thái `.active` đúng màu chính `#b3121b`. |
| 10 | Không sửa hành vi và API của 3 màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`). | Đạt | Mở lại cả 3 màn cũ kiểm tra bên dưới. |

## 2. Kiểm tra lại 3 màn cũ

| Màn hình | Trạng thái | Kiểm tra |
|---|---|---|
| Phòng họp | Hoạt động bình thường | Hiển thị danh sách phòng từ `/api/rooms`, bấm `Đặt phòng này` chuyển đúng sang form đặt phòng. |
| Đặt phòng | Hoạt động bình thường | Tạo lịch mới qua `POST /api/bookings`, thông báo kết quả đúng. |
| Lịch của tôi | Hoạt động bình thường | Hiển thị lịch của `Nam`, hỗ trợ `Đổi giờ` và `Hủy lịch` xác nhận tại chỗ. |
