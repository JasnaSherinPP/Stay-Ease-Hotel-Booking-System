import Navbar from "./components/Navbar";
import "./App.css";
import Home from "./pages/Home";
import MyBookings from "./pages/MyBookings";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;