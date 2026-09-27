import { NavLink } from "react-router-dom";
import {
  FaThLarge,
  FaCrosshairs,
  FaChartPie,
  FaHistory,
  FaInfoCircle,
  FaTimes,
  FaLayerGroup,
} from "react-icons/fa";

export default function Sidebar({ isOpen, onClose }) {
  const navItems = [
    { to: "/", label: "Dashboard", icon: <FaThLarge /> },
    { to: "/predict", label: "Predict", icon: <FaCrosshairs /> },
    { to: "/analytics", label: "Analytics", icon: <FaChartPie /> },
    { to: "/history", label: "History", icon: <FaHistory /> },
    { to: "/about", label: "About", icon: <FaInfoCircle /> },
  ];

  return (
    <aside className={`sidebar ${isOpen ? "open" : ""}`}>
      {/* Brand Header */}
      <div className="sidebar-brand-wrapper">
        <div className="sidebar-brand">
          <div className="brand-icon-box">
            <FaLayerGroup className="brand-icon" />
          </div>
          <div className="brand-text">
            <h2>MiM-UNet</h2>
            <span>AI BUILDING SEGMENTATION</span>
          </div>
        </div>

        {/* Mobile close button */}
        <button
          className="sidebar-close-btn"
          onClick={onClose}
          aria-label="Close navigation"
        >
          <FaTimes />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-nav-item ${isActive ? "active" : ""}`
            }
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}