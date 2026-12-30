const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
// for email sending booking confirmation
const nodemailer = require("nodemailer");

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const Booking = require("./model/Booking");

require("dotenv").config();

// email adding
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("StayEase Server is Running!");
});

app.post("/api/bookings", async (req, res) => {
  try {
    const booking = new Booking(req.body);
    await booking.save();

    // email
    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: booking.email,
        subject: "StayEase - Booking Confirmation",
        html: `
          <h2>Booking Confirmed!</h2>
          <p>Hello ${booking.name},</p>
          <p>Your room booking has been successfully received.</p>
          <p><strong>Room:</strong> ${booking.roomName}</p>
          <p><strong>Check-in:</strong> ${booking.checkIn}</p>
          <p><strong>Check-out:</strong> ${booking.checkOut}</p>
          <p><strong>Guests:</strong> ${booking.guests}</p>
          <p>Thank you for choosing StayEase!</p>
        `,
    });

    res.status(201).json({
      message: "Booking saved successfully!",
      booking: booking,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error saving booking",
      error: error.message,
    });
  }
});

app.get("/api/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find();

    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({
      message: "Error fetching bookings",
      error: error.message,
    });
  }
});

// deleting booking

app.delete("/api/bookings/:id", async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.status(200).json({
      message: "Booking deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting booking",
      error: error.message,
    });
  }
});

// update
app.put("/api/bookings/:id", async (req, res) => {
  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedBooking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.status(200).json({
      message: "Booking updated successfully!",
      booking: updatedBooking,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error updating booking",
      error: error.message,
    });
  }
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })

 .catch((error) => {
  console.log("MongoDB Connection Error:", error.message);
  console.dir(error.reason?.servers, { depth: 5 });
});