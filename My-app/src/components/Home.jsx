import React from "react";
import { Link } from "react-router-dom";


function Home() {
  return (
    <div className="home-premium">

      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <div className="container min-vh-100 d-flex flex-column justify-content-center">
        <div className="row align-items-center w-100 flex-grow-1 py-5">
     
          <div className="col-lg-5 position-relative mb-5 mb-lg-0 text-center text-lg-start">
            <div className="hero-card-frame">
              <div className="profile-ring-premium"></div>
              <img
                src="/images/Main.JPG"
                alt="profile"
                className="img-fluid hero-img-premium shadow"
              />
              <div className="experience-badge shadow-sm">
                <span className="fw-bold">6 Month</span>
                <span className="small d-block text-muted">Experience</span>
              </div>
            </div>
          </div>

          <div className="col-lg-7 ps-lg-5">
            <div className="reveal-text">
              <span className="badge bg-white text-primary shadow-sm border px-3 py-2 mb-3 rounded-pill fw-bold">
                <span className="online-dot"></span> AVAILABLE FOR HIRE
              </span>
              <h1 className="display-2 fw-bolder main-title">
                Front <span className="text-gradient">End</span> Experiences.
              </h1>
              
              <div className="typing-container mt-3">
                <h4 className="typing-text-premium text-muted">MERN Stack Developer & Designer</h4>
              </div>

              <p className="description-premium mt-4 text-secondary lead">
                Main sirf code nahi likhta, main digital solutions design karta hoon. 
                Biology background se hone ki wajah se mera approach detail-oriented aur logical hai.
              </p>

              <div className="action-grid mt-5">
                <Link to="/resume" className="premium-btn btn-gold">
                  <div className="btn-content">
                    <i className="bi bi-file-earmark-person"></i>
                    <span>Resume</span>
                  </div>
                </Link>

                <Link to="/projects" className="premium-btn btn-coral">
                  <div className="btn-content">
                    <i className="bi bi-cpu"></i>
                    <span>Projects</span>
                  </div>
                </Link>

                <Link to="/contact" className="premium-btn btn-teal">
                  <div className="btn-content">
                    <i className="bi bi-chat-dots"></i>
                    <span>Contact</span>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <footer className="footer-premium py-5 border-top mt-5">
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
            <div className="footer-left">
              <p className="mb-0 text-muted small">
                © 2025 <span className="fw-bold text-dark">devQsoft</span>. Made with ❤️ in India.
              </p>
            </div>
            
            <div className="footer-center d-flex gap-4">
               <a href="mailto:devQsoft@gmail.com" className="text-decoration-none text-muted small hover-dark">
                 <i className="bi bi-envelope me-1"></i> devQsoft@gmail.com
               </a>
               <a href="tel:7000998797" className="text-decoration-none text-muted small hover-dark">
                 <i className="bi bi-phone me-1"></i> +91 7000-XX-XX
               </a>
            </div>

            <div className="footer-right">
               <div className="d-flex gap-3">
                <a href="#" className="btn btn-outline-info btn-sm rounded-circle"><i className="fab fa-linkedin-in"></i></a>
                <a href="#" className="btn btn-outline-info btn-sm rounded-circle"><i className="fab fa-twitter"></i></a>
                <a href="#" className="btn btn-outline-info btn-sm rounded-circle"><i className="fab fa-github"></i></a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default Home;