import React from "react";

function Resume() {
  return (
    <div className="resume-wrapper bg-light py-5">
      <div className="container shadow-lg bg-white rounded-4 overflow-hidden">
        <div className="row g-0">


          <div className="col-lg-4 bg-dark text-white p-5">
            <div className="text-center mb-5">
              <div className="text-center mb-5">
                <img
                  src="/images/Main.JPG"
                  alt="Profile"
                  className="rounded-circle"
                  style={{
                    width: "150px",
                    height: "150px",
                    objectFit: "cover",
                  }}
                />
                </div>
                <h2 className="fw-bold">HARSH BHAWSAR</h2>
                <p className="text-info">MERN Stack Developer</p>
              </div>

            <div className="mb-5">
              <h5 className="text-uppercase border-bottom pb-2 mb-3">Contact</h5>
              <p className="small mb-2"><i className="bi bi-telephone-fill me-2 text-info"></i> +91 7000---9987-97</p>
              <p className="small mb-2"><i className="bi bi-envelope-fill me-2 text-info"></i> devQsoft@gmail.com</p>
              <p className="small"><i className="bi bi-geo-alt-fill me-2 text-info"></i> Indore, MP</p>
            </div>

            <div>
              <h5 className="text-uppercase border-bottom pb-2 mb-3">Follow Me</h5>
              <div className="d-flex gap-3">
                <a href="https://www.linkedin.com/feed/" className="btn btn-outline-info btn-sm rounded-circle"><i className="fab fa-linkedin-in"></i></a>
                <a href="https://github.com/" className="btn btn-outline-info btn-sm rounded-circle"><i className="fab fa-twitter"></i></a>
                <a href="#" className="btn btn-outline-info btn-sm rounded-circle"><i className="fab fa-github"></i></a>
              </div>
            </div>
          </div>

          <div className="col-lg-8 p-5">

            <section className="mb-5">
              <h3 className="section-title mb-4">
                <i className="bi bi-briefcase-fill me-2 text-primary"></i> Work Experience
              </h3>

              <div className="timeline-item border-start border-primary border-3 ps-4 pb-4 position-relative">
                <span className="badge bg-primary mb-2">2025 - Present</span>
                <h5 className="fw-bold">ReactJS Developer</h5>
                <p className="text-muted fw-bold">devQsoft Technology</p>
                <p className="text-secondary small">
                  Professional coding environment mein live projects par kaam kiya aur 6 months ki successful internship complete ki.
                </p>
              </div>

              <div className="timeline-item border-start border-primary border-3 ps-4 pb-2 position-relative">
                <span className="badge bg-secondary mb-2">2024 - 2025</span>
                <h5 className="fw-bold">MERN Stack Trainee</h5>
                <p className="text-muted fw-bold">Shiva Concept Solution</p>
                <p className="text-secondary small">
                  Full stack web development ki core concepts seekhi aur project build kiye.
                </p>
              </div>
            </section>

            <section className="mb-5">
              <h3 className="section-title mb-4">
                <i className="bi bi-gear-fill me-2 text-primary"></i> Skills & Expertise
              </h3>
              <div className="d-flex flex-wrap gap-2">
                {['ReactJS', 'MERN Stack', 'Firebase', 'Redux', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap', 'HTML5', 'Css5'].map(skill => (
                  <span key={skill} className="skill-badge px-3 py-2 bg-light border rounded-pill shadow-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="section-title mb-4">
                <i className="bi bi-mortarboard-fill me-2 text-primary"></i> Education
              </h3>
              <div className="card border-0 shadow-sm p-3 bg-light">
                <div className="d-flex justify-content-between">
                  <h6 className="fw-bold mb-0">Bachelor's Degree (B.Sc Plain Bio)</h6>
                  <span className="text-primary fw-bold">7.1 CGPA</span>
                </div>
                <p className="mb-1 small">Shree Ji Degree College, Khargone</p>
                <p className="text-muted small mb-0">2021 - 2024 | First Division</p>
              </div>
            </section>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;