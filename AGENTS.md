# Quy ước màn "Lịch theo phòng"

- Chọn phòng từ `<select>` danh sách `/api/rooms`; hiển thị lịch của phòng đó.
- Chỉ hiển thị lịch chưa hủy (`GET /api/bookings` đã lọc `cancelled_at IS NULL`).
- Sắp xếp lịch tăng dần theo `date`, sau đó `startTime`.
- Hiển thị bằng thẻ `.booking-card` trong `.booking-list`, không dùng `<table>`.
- Mỗi thẻ ghi tiêu đề (`title`), người đặt (`owner`), ngày giờ.
- Định dạng ngày `Thứ Hai, 14/12`, giờ `09:00–10:00` (en-dash, không khoảng trắng).
- Phòng không có lịch hiện `.empty-state`: `Phòng này chưa có lịch đặt nào.`
- Màn chỉ xem: không có nút sửa, đổi giờ hay hủy lịch.
- Thêm tab điều hướng `Lịch theo phòng` dùng class `.nav-btn` / `.nav-btn.active`.
- Không sửa hành vi và API của 3 màn cũ (`Phòng họp`, `Đặt phòng`, `Lịch của tôi`).
