import React from "react";

function Project() {
  const projectList = [
    {
      id: 1,
      title: "Rankers Online-Plateform",
      description: "Ek fully functional MERN platform jisme Redux toolkit aur Firebase authentication ka use kiya gaya hai. User-friendly dashboard aur payment integration bhi shamil hai.",
      tech: ["React", "Firebase", "Redux-Saga", "Redux", "Xsxl", "Javascript"],
      image: "/images/Online.jpg", 
      link: "#"
    },
    {
      id: 2,
      title: "Portfolio",
      description: "Yeh mera portfolio hai meri sari details isme rhegi aur isme new unique authurised kiye hai bhot Dhynamic portfolio hai mera yeh.",
      tech: ["React.js", "Bootstrap", "Javascript", "Css"],
      image: "/images/Portfolio.jpg",
      link: "#"
    },
     {
      id: 3,
      title: "Quiz-App Application",
      description: "Ek fully functional MERN platform jisme mene node.js aur react.js use kiya hai Full stack Mini Project hai yeh Quiz-App Application.",
      tech: ["React", "Bootstrap", "Javascript", "Css", "Node.js", "Express"],
      image: "/images/Quiz.jpg", 
      link: "#"
    },
  ];

  return (
    <div className="project-section py-5">
      <div className="container mt-5">
        <div className="text-center mb-5">
          <h6 className="text-primary fw-bold text-uppercase tracking-widest">My Portfolio</h6>
          <h1 className="display-4 fw-bolder">Featured <span className="text-gradient">Projects</span></h1>
          <div className="custom-underline mx-auto"></div>
        </div>

        {projectList.map((project, index) => (
          <div
            key={project.id}
            className={`row align-items-center mb-100 project-row ${index % 2 !== 0 ? 'flex-row-reverse' : ''}`}
          >

            <div className="col-lg-5 mb-4 mb-lg-0 px-lg-5">
              <div className="project-content">
                <span className="project-number">0{index + 1}</span>
                <h2 className="fw-bold mb-3">{project.title}</h2>
                <p className="text-secondary lead-sm mb-4">
                  {project.description}
                </p>

                <div className="d-flex flex-wrap gap-2 mb-4">
                  {project.tech.map(t => (
                    <span key={t} className="tech-tag">{t}</span>
                  ))}
                </div>

                <a href={project.link} className="btn-view-project">
                  View Case Study <i className="bi bi-arrow-up-right-circle ms-2"></i>
                </a>
              </div>
            </div>

            <div className="col-lg-7">
              <div className="image-container">
                <div className="image-overlay"></div>
                <img
                  src={project.image}
                  alt={project.title}
                  className="img-fluid project-img shadow-lg"
                />
              </div>
            </div>
          </div>
        ))}


         <footer className="footer-premium py-4 border-top mt-5">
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

export default Project;