import RoomCard from "../components/RoomCard";
import { rooms } from "../data/data";

import { useState } from "react";

import BookingForm from "../components/BookingForm";

function Home() {

const [guests, setGuests] = useState("1");
const [filteredRooms, setFilteredRooms] = useState(rooms);

const [selectedRoom, setSelectedRoom] = useState("");

const handleBook = (roomName) => {
  //alert(roomName)
  setSelectedRoom(roomName);
};

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Perfect Stay</h1>

          <p>
            Experience comfort, luxury and unforgettable moments
            with StayEase.
          </p>

          {/* button book now */}
          <button onClick={() => document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" })}>
             Explore Rooms
          </button>
        </div>
      </section>

      <section className="search-section">
        <h2>Find Your Stay</h2>

        <div className="search-box">
          <div>
            <label>Check In</label>
            <input type="date" />
          </div>

          <div>
            <label>Check Out</label>
            <input type="date" />
          </div>

          <div>
            <label>Guests</label>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>

          <button onClick={() => setFilteredRooms(rooms.filter((room) =>room.capacity >= Number(guests)))}>
            Search Rooms
          </button>
          {/* button for clearing */}
          <button onClick={() => setFilteredRooms(rooms)}>
            Clear Filter
          </button>
        </div>
      </section>

      <section className="rooms-section" id="rooms">
        <h2>Our Featured Rooms</h2>
        <div className="rooms-container">
          {filteredRooms.map((room) =>(
            <RoomCard
            key={room.id}
            image={room.image}
            name={room.name}
            description={room.description}
            price={room.price}
            onBook={handleBook}
          />
          ))}
        </div>
      </section>

      {/* about and contact */}

      <section className="about-section" id="about">
        <h2>About StayEase</h2>
        <p>
          StayEase makes finding and booking your perfect stay simple.
          We offer comfortable rooms, easy reservations and a seamless
          booking experience for every guest.
        </p>
      </section>

      <section className="contact-section" id="contact">
          <h2>Contact Us</h2>
          <p>Have questions? We are here to help!</p>
          <p>Email: support@stayease.com</p>
          <p>Phone: +971 50 600 2050</p>
      </section>


      {selectedRoom && (
        <BookingForm
           roomName={selectedRoom}
           onClose={() => setSelectedRoom("")}
        />
     )}
    </>
  );
}

export default Home;