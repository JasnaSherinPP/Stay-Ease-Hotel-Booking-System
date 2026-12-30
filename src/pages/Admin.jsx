import { useEffect, useState } from "react";

function Admin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then((response) => response.json())
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Error fetching bookings:", error);
        setLoading(false);
      });
  }, []);

//   calculate booking count for 3 status
const totalBookings = bookings.length;

const confirmedBookings = bookings.filter(
  (booking) => (booking.status || "Confirmed") === "Confirmed"
).length;

const completedBookings = bookings.filter(
  (booking) => booking.status === "Completed"
).length;

const cancelledBookings = bookings.filter(
  (booking) => booking.status === "Cancelled"
).length;

// total revenue counting

const roomPrices = {
  "Standard Room": 250,
  "Deluxe Room": 400,
  "Luxury Suite": 650,
};

const totalRevenue = bookings
  .filter(
    (booking) =>
      booking.status === "Confirmed" ||
      booking.status === "Completed" ||
      !booking.status
  )
  .reduce(
    (total, booking) =>
      total + (roomPrices[booking.roomName] || 0),
    0
  );

  if (loading) {
    return <h2>Loading Admin Dashboard...</h2>;
  }

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <p>Welcome to StayEase Admin Panel</p>

      <div className="admin-stats">
       <div className="admin-stat-card">
        <h3>Total Bookings</h3>
        <p>{totalBookings}</p>
       </div>

        <div className="admin-stat-card">
            <h3>Confirmed</h3>
            <p>{confirmedBookings}</p>
        </div>

        <div className="admin-stat-card">
            <h3>Completed</h3>
            <p>{completedBookings}</p>
        </div>

        <div className="admin-stat-card">
            <h3>Cancelled</h3>
            <p>{cancelledBookings}</p>
        </div>

        {/* total revenue */}
        <div className="admin-stat-card">
          <h3>Total Revenue</h3>
          <p>AED {totalRevenue.toLocaleString()}</p>
        </div>
      </div>
        {/* recent booking */}
       <div className="recent-bookings">
         <h2>Recent Bookings</h2>

        <table>
         <thead>
           <tr>
              <th>Guest Name</th>
              <th>Room</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Status</th>
           </tr>
         </thead>

          <tbody>
            {bookings.slice(-5).reverse().map((booking) => (
              <tr key={booking._id}>
                <td>{booking.name}</td>
                <td>{booking.roomName}</td>
                <td>{booking.checkIn}</td>
                <td>{booking.checkOut}</td>
                <td>{booking.status || "Confirmed"}</td>
              </tr>
            ))}
          </tbody>
       </table>
     </div> 
  </div>
  );
}

export default Admin;