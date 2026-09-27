import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar({ onToggleMenu }) {
  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          className="mobile-menu-btn"
          onClick={onToggleMenu}
          aria-label="Toggle navigation menu"
        >
          <FaBars />
        </button>

        <h1 className="navbar-title">MiM-UNet Building Segmentation</h1>
      </div>

      <div className="navbar-right">
        <Link to="/predict" className="navbar-cta-btn">
          <span>Analyze Image</span>
        </Link>
      </div>
    </header>
  );
}