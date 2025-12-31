import React, { useState } from "react";
import axios from "axios";

function Contact() {

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/contact", formData);
      alert(res.data.message || "Message sent successfully");

      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        subject: "",
        message: ""
      });
    } catch (error) {
      console.log(error.response);  
       alert("Server Error");
    }
  };

  return (
    <div className="contact-wrapper py-5">
      <div className="container my-5">
        <div className="contact-card shadow-lg overflow-hidden">
          <div className="row g-0">

            <div className="col-lg-5 contact-info-panel p-5 text-white d-flex flex-column justify-content-center">
              <div className="animate-fade-in">
                <h6 className="text-uppercase tracking-widest opacity-75 mb-2">Get in touch</h6>
                <h2 className="display-5 fw-bold mb-4">
                  Let's work <br /> <span className="text-accent">together</span>
                </h2>
                <p className="opacity-75 mb-5">
                  I'm currently available for freelance work and full-time positions.
                  Let's build something amazing!
                </p>

                <div className="info-item d-flex align-items-center mb-4">
                  <div className="icon-box me-3">
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                  <div>
                    <p className="mb-0 small opacity-75">Phone</p>
                    <p className="mb-0 fw-bold">+91 123 456 7890</p>
                  </div>
                </div>

                <div className="info-item d-flex align-items-center mb-4">
                  <div className="icon-box me-3">
                    <i className="bi bi-envelope-at-fill"></i>
                  </div>
                  <div>
                    <p className="mb-0 small opacity-75">Email</p>
                    <p className="mb-0 fw-bold">devQsoft@gmail.com</p>
                  </div>
                </div>

                <div className="social-links d-flex gap-3 mt-4">
                  <a href="https://www.linkedin.com/feed/" className="social-icon"><i className="bi bi-linkedin"></i></a>
                  <a href="https://github.com/" className="social-icon"><i className="bi bi-github"></i></a>
                  <a href="#" className="social-icon"><i className="bi bi-twitter-x"></i></a>
                </div>
              </div>
            </div>

            <div className="col-lg-7 bg-white p-5">
              <form className="contact-form animate-slide-up" onSubmit={handleSubmit}>
                <div className="row g-4">

                  <div className="col-md-6">
                    <div className="form-floating mb-3">
                      <input type="text" className="form-control custom-input"
                        id="firstName" placeholder="First Name"
                        value={formData.firstName} onChange={handleChange} />
                      <label htmlFor="firstName">First Name *</label>
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-floating mb-3">
                      <input type="text" className="form-control custom-input"
                        id="lastName" placeholder="Last Name"
                        value={formData.lastName} onChange={handleChange} />
                      <label htmlFor="lastName">Last Name *</label>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="form-floating mb-3">
                      <input type="email" className="form-control custom-input"
                        id="email" placeholder="Email"
                        value={formData.email} onChange={handleChange} />
                      <label htmlFor="email">Email address *</label>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="form-floating mb-3">
                      <input type="text" className="form-control custom-input"
                        id="subject" placeholder="Subject"
                        value={formData.subject} onChange={handleChange} />
                      <label htmlFor="subject">Subject</label>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="form-floating">
                      <textarea className="form-control custom-input"
                        id="message" style={{ height: "150px" }}
                        value={formData.message} onChange={handleChange}></textarea>
                      <label htmlFor="message">How can I help you?</label>
                    </div>
                  </div>

                  <div className="col-12 mt-4">
                    <button type="submit" className="btn submit-btn-v2 py-3 w-100 shadow">
                      Send Message <i className="bi bi-send-fill ms-2"></i>
                    </button>
                  </div>

                </div>
              </form>
            </div>

          </div>
        </div>

        <footer className="footer-premium py-4 border-top" style={{ marginTop: "80px" }}>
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

export default Contact;
