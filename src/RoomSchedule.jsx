import {useEffect, useState} from 'react';

const WEEKDAYS = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];

function formatDate(isoDate) {
  const [year, month, day] = String(isoDate).split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const date = new Date(year, month - 1, day);
  const weekday = WEEKDAYS[date.getDay()];
  const dd = String(day).padStart(2, '0');
  const mm = String(month).padStart(2, '0');
  return `${weekday}, ${dd}/${mm}`;
}

export default function RoomSchedule() {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch('/api/rooms').then((res) => {
        if (!res.ok) throw new Error('Không tải được danh sách phòng');
        return res.json();
      }),
      fetch('/api/bookings').then((res) => {
        if (!res.ok) throw new Error('Không tải được danh sách lịch');
        return res.json();
      }),
    ])
      .then(([roomsData, bookingsData]) => {
        if (!active) return;
        setRooms(roomsData);
        setBookings(bookingsData);
        if (roomsData.length > 0) {
          setSelectedRoomId(String(roomsData[0].id));
        }
        setLoading(false);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="status-text">Đang tải lịch theo phòng...</p>;
  }

  if (error) {
    return <p className="error-text">{error}</p>;
  }

  const filteredBookings = bookings
    .filter((item) => String(item.roomId) === String(selectedRoomId))
    .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime));

  return (
    <section className="room-schedule" aria-label="Lịch theo phòng">
      <label>
        Chọn phòng
        <select
          value={selectedRoomId}
          onChange={(event) => setSelectedRoomId(event.target.value)}
        >
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.name}
            </option>
          ))}
        </select>
      </label>

      {filteredBookings.length === 0 ? (
        <div className="empty-state">
          <p>Phòng này chưa có lịch đặt nào.</p>
        </div>
      ) : (
        <div className="booking-list">
          {filteredBookings.map((booking) => (
            <article key={booking.id} className="booking-card">
              <div className="booking-card-main">
                <div className="booking-info">
                  <h2 className="booking-title">{booking.title}</h2>
                  <p className="booking-room">Người đặt: {booking.owner}</p>
                  <p className="booking-time">
                    {formatDate(booking.date)} · {booking.startTime}–{booking.endTime}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
