import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import "../styles/Navbar.css";

const primaryNavigation = [
  { label: "Home", to: "/", end: true },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Softwares", to: "/softwares" },
];
const menuNavigation = [
  { label: "Software Development", to: "/software-development" },
  { label: "Products", to: "/products" },
  { label: "Our Team", to: "/team" },
  { label: "About", to: "/about" },
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms & Conditions", to: "/terms" },
];

function Navbar() {
  const [openPath, setOpenPath] = useState(null);
  const location = useLocation();
  const isOpen = openPath === location.pathname;
  const closeMenu = () => setOpenPath(null);
  const toggleMenu = () => setOpenPath(isOpen ? null : location.pathname);

  useEffect(() => {
    if (!isOpen) return undefined;
    const closeOnEscape = (event) => { if (event.key === "Escape") closeMenu(); };
    const closeOnOutsideClick = (event) => { if (!event.target.closest(".navbar-menu-wrap")) closeMenu(); };
    window.addEventListener("keydown", closeOnEscape);
    document.addEventListener("click", closeOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("click", closeOnOutsideClick);
    };
  }, [isOpen]);

  const renderLink = (item) => (
    <NavLink key={item.to} to={item.to} end={item.end}
      className={({ isActive }) => isActive ? "active" : ""}
      onClick={closeMenu}>{item.label}</NavLink>
  );

  return (
    <header className={"navbar" + (isOpen ? " navbar-open" : "")}>
      <Link to="/" className="navbar-logo" aria-label="Starrex Technologies home" onClick={closeMenu}>
        <img src="/starrex-logo.png" alt="Starrex Technologies" />
      </Link>
      <nav className="navbar-primary-links" aria-label="Primary navigation">
        {primaryNavigation.map(renderLink)}
      </nav>
      <div className="navbar-actions">
        <div className="navbar-menu-wrap">
          <button className="navbar-menu-button" type="button"
            aria-label={isOpen ? "Close pages menu" : "Open pages menu"}
            aria-expanded={isOpen} aria-controls="navbar-more-menu"
            onClick={(event) => { event.stopPropagation(); toggleMenu(); }}>
            <span /><span /><span />
          </button>
          <nav className={"navbar-more-menu" + (isOpen ? " is-open" : "")}
            id="navbar-more-menu" aria-label="More pages">
            <div className="navbar-mobile-primary">
              <p className="navbar-menu-heading">MAIN PAGES</p>
              {primaryNavigation.map(renderLink)}
            </div>
            <div className="navbar-explore-more">
              <p className="navbar-menu-heading">EXPLORE MORE</p>
              {menuNavigation.map(renderLink)}
            </div>
          </nav>
        </div>
        <NavLink to="/contact" className={({ isActive }) => "navbar-contact" + (isActive ? " active" : "")} onClick={closeMenu}>
          Contact <span aria-hidden="true">↗</span>
        </NavLink>
      </div>
    </header>
  );
}
export default Navbar;
