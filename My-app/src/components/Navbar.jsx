import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top transition-all ${
        scrolled ? "navbar-glass shadow-sm py-2" : "navbar-transparent py-3"
      }`}
    >
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="brand-box me-2">HB</div>
          <span className="fw-bolder tracking-tighter fs-4 brand-text">
            Harsh <span className="text-primary">Bhawsar</span>
          </span>
        </Link>

        <button
          className="navbar-toggler border-0 shadow-none"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav align-items-center">
            {[
              { name: "Resume", path: "/resume" },
              { name: "Projects", path: "/projects" },
              { name: "Contact", path: "/contact" },
            ].map((item) => (
              <li className="nav-item mx-lg-2" key={item.name}>
                <Link
                  className={`nav-link custom-nav-link ${
                    location.pathname === item.path ? "active-link" : ""
                  }`}
                  to={item.path}
                >
                  {item.name}
                </Link>
              </li>
            ))}

            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <Link to="/contact" className="btn btn-primary rounded-pill px-4 shadow-sm fw-bold">
                Let's Talk <i className="bi bi-arrow-right ms-1"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;