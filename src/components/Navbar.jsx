
import { Link, useLocation, useNavigate } from "react-router-dom";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 300);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <nav>
      <h2>StayEase</h2>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <a href="/#rooms" onClick={(e) => {
          e.preventDefault();
          scrollToSection("rooms");
        }}>Rooms</a>

        <a href="/#about" onClick={(e) => {
          e.preventDefault();
          scrollToSection("about");
        }}>About</a>

        <a href="/#contact" onClick={(e) => {
          e.preventDefault();
          scrollToSection("contact");
        }}>Contact</a>

        <Link to="/my-bookings">My Bookings</Link>
      </div>

      <button onClick={() => scrollToSection("rooms")}>
        Book Now
      </button>
    </nav>
  );
}

export default Navbar;
