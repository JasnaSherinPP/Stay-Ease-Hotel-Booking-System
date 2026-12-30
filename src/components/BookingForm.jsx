function BookingForm({ roomName, onClose }) {

  const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const bookingData = {
    name: formData.get("name"),
    email: formData.get("email"),
    roomName: roomName,
    checkIn: formData.get("checkin"),
    checkOut: formData.get("checkout"),
    guests: Number(formData.get("guests")),
  };

  try {
    const response = await fetch("http://localhost:5000/api/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(bookingData),
    });

    const result = await response.json();

    if (response.ok) {
      alert("Booking saved successfully!");
      onClose();
    }else {
      alert(result.error || result.message);
    }
    
  } catch (error) {
    alert("Unable to connect to the server.");
  }
};

  return (
    <form className="booking-form" onSubmit={handleSubmit}>
      <h2>Book Your Stay</h2>

      <h3>Selected Room: {roomName}</h3>

      <label>Full Name</label>
      <input type="text" name="name" placeholder="Enter your name" required />

      <label>Email Address</label>
      <input type="email" name="email" placeholder="Enter your email" required />

      <label>Check In</label>
      <input type="date" name="checkin" required />

      <label>Check Out</label>
      <input type="date" name="checkout" required />

      <label>Number of Guests</label>
      <select name="guests" required>
        <option value="">Select Guests</option>
        <option value="1">1 Guest</option>
        <option value="2">2 Guests</option>
        <option value="3">3 Guests</option>
        <option value="4">4 Guests</option>
      </select>

      <button type="submit">Confirm Booking</button>

      <button type="button" onClick={onClose}>Close</button>
    </form>
  );
}

export default BookingForm;