
import { useEffect, useState } from "react";

import jsPDF from "jspdf";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingBooking, setEditingBooking] = useState(null);

  const [viewingBooking, setViewingBooking] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  // pdf creating
  const downloadBookingPDF = (booking) => {
          const doc = new jsPDF();

          doc.setFontSize(20);
          doc.text("StayEase - Booking Details", 20, 20);

          doc.setFontSize(12);
          doc.text(`Guest Name: ${booking.name}`, 20, 40);
          doc.text(`Email: ${booking.email}`, 20, 50);
          doc.text(`Room: ${booking.roomName}`, 20, 60);
          doc.text(`Check-in: ${booking.checkIn}`, 20, 70);
          doc.text(`Check-out: ${booking.checkOut}`, 20, 80);
          doc.text(`Guests: ${booking.guests}`, 20, 90);
          doc.text(`Status: ${booking.status || "Confirmed"}`, 20, 100);

          doc.save(`StayEase-Booking-${booking.name}.pdf`);
   };

  // DELETE BOOKING
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${id}`,
        { method: "DELETE" }
      );

      const result = await response.json();

      if (response.ok) {
        setBookings((previousBookings) =>
          previousBookings.filter((booking) => booking._id !== id)
        );
        alert("Booking cancelled successfully!");
      } else {
        alert(result.message || "Unable to cancel booking.");
      }
    } catch (error) {
      alert("Unable to connect to the server.");
    }
  };

  // EDIT BOOKING
  const handleEdit = (booking) => {
    setEditingBooking(booking);
  };


  //   addng hndle status fnctn
  // UPDATE BOOKING STATUS
  const handleStatusChange = async (id, newStatus) => {
     try {
         const response = await fetch(
         `http://localhost:5000/api/bookings/${id}`,
         {
          method: "PUT",
             headers: {
             "Content-Type": "application/json",
          },
         body: JSON.stringify({ status: newStatus }),
         }
       );

        const result = await response.json();

        if (response.ok) {
        setBookings((previousBookings) =>
            previousBookings.map((booking) =>
            booking._id === id ? result.booking : booking
            )
        );

        alert("Booking status updated successfully!");
         } else {
         alert(result.message || "Unable to update status.");
        }
         } catch (error) {
        alert("Unable to connect to the server.");
          }
    };


  // UPDATE BOOKING
  const handleUpdate = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const updatedData = {
      name: formData.get("name"),
      email: formData.get("email"),
      checkIn: formData.get("checkIn"),
      checkOut: formData.get("checkOut"),
      guests: Number(formData.get("guests")),
    };

    try {
      const response = await fetch(
        `http://localhost:5000/api/bookings/${editingBooking._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedData),
        }
      );

      const result = await response.json();

      if (response.ok) {
        setBookings((previousBookings) =>
          previousBookings.map((booking) =>
            booking._id === editingBooking._id
              ? result.booking
              : booking
          )
        );

        setEditingBooking(null);
        alert("Booking updated successfully!");
      } else {
        alert(result.message || "Unable to update booking.");
      }
    } catch (error) {
      alert("Unable to connect to the server.");
    }
  };

  // FETCH BOOKINGS
  useEffect(() => {
    fetch("http://localhost:5000/api/bookings")
      .then((response) => response.json())
      .then((data) => {
        setBookings(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching bookings:", error);
        setLoading(false);
      });
  }, []);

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

  // adding serach and filter
  const filteredBookings = bookings.filter((booking) => {
      const matchesSearch =
        booking.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        booking.roomName.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || booking.status === statusFilter;

      return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <h2>Loading bookings...</h2>;
  }

  return (
    <div className="my-bookings">
      <h1>My Bookings</h1>
      <div className="booking-filters">
      <input
        type="text"
        placeholder="Search guest or room name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option value="All">All Bookings</option>
        <option value="Confirmed">Confirmed</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>
    </div>

      <div className="booking-summary">

            <div className="summary-card">
                <h3>Total Bookings</h3>
                <p>{totalBookings}</p>
            </div>

            <div className="summary-card">
                <h3>Confirmed</h3>
                <p>{confirmedBookings}</p>
            </div>

            <div className="summary-card">
                <h3>Completed</h3>
                <p>{completedBookings}</p>
            </div>

            <div className="summary-card">
                <h3>Cancelled</h3>
            <p>{cancelledBookings}</p>
            </div>

        </div>

      {/* addind popup */}
      {viewingBooking && (
        <div className="booking-details-popup">
          <div className="booking-details-content">
            <h2>Booking Details</h2>

            <p><strong>Room:</strong> {viewingBooking.roomName}</p>
            <p><strong>Guest Name:</strong> {viewingBooking.name}</p>
            <p><strong>Email:</strong> {viewingBooking.email}</p>
            <p><strong>Check-in:</strong> {viewingBooking.checkIn}</p>
            <p><strong>Check-out:</strong> {viewingBooking.checkOut}</p>
            <p><strong>Guests:</strong> {viewingBooking.guests}</p>
            <p><strong>Status:</strong> {viewingBooking.status || "Confirmed"}</p>

            {/* pdf button */}
            <button onClick={() => downloadBookingPDF(viewingBooking)}>
              Download PDF
            </button>

            <button onClick={() => setViewingBooking(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* ediut booking */}

      {editingBooking && (
        <div className="edit-booking-form">
          <h2>Edit Booking</h2>

          <form onSubmit={handleUpdate}>
            <label>Guest Name</label>
            <input
              type="text"
              name="name"
              defaultValue={editingBooking.name}
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              defaultValue={editingBooking.email}
              required
            />

            <label>Check-in Date</label>
            <input
              type="date"
              name="checkIn"
              defaultValue={editingBooking.checkIn}
              required
            />

            <label>Check-out Date</label>
            <input
              type="date"
              name="checkOut"
              defaultValue={editingBooking.checkOut}
              required
            />

            <label>Number of Guests</label>
            <input
              type="number"
              name="guests"
              defaultValue={editingBooking.guests}
              min="1"
              required
            />

            <button type="submit">Save Changes</button>

            <button
              type="button"
              onClick={() => setEditingBooking(null)}
            >
              Cancel
            </button>
          </form>
        </div>
      )}

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        filteredBookings.map((booking) => (
          <div className="booking-card" key={booking._id}>
            <h3>{booking.roomName}</h3>
            <p>Guest Name: {booking.name}</p>
            <p>Email: {booking.email}</p>
            <p>Check-in: {booking.checkIn}</p>
            <p>Check-out: {booking.checkOut}</p>
            <p>Guests: {booking.guests}</p>

            <p className="booking-status">
                Status: 
                <span className={`status-badge ${(booking.status || "Confirmed").toLowerCase()}`}>
                  {booking.status || "Confirmed"}
                </span>
            </p>

            <select
                className={`status-select ${(booking.status || "Confirmed").toLowerCase()}`}
                value={booking.status || "Confirmed"}
                onChange={(e) =>
                handleStatusChange(booking._id, e.target.value)
                }
            >
                 <option value="Confirmed">Confirmed</option>
                 <option value="Completed">Completed</option>
                 <option value="Cancelled">Cancelled</option>
            </select>

            <button onClick={() => setViewingBooking(booking)}>
                View Details
            </button>

            <button onClick={() => handleEdit(booking)}>
              Edit Booking
            </button>

            <button onClick={() => handleDelete(booking._id)}>
              Cancel Booking
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;
