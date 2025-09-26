import React from "react";

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title reveal">My Projects</h2>
        <div className="projects-container reveal">
          <div className="project-card">
            <img
              src="https://placehold.co/600x400/4a6fa5/white?text=Web+Portfolio"
              alt="Web Portfolio"
            />
            <div className="project-info">
              <h3>Responsive Web Portfolio</h3>
              <p>
                A fully responsive web application built with HTML, CSS, and JavaScript.
                Features modern design and user-friendly interface.
              </p>
              <div className="project-links">
                <a href="#"><i className="fab fa-github"></i> Code</a>
                <a href="#"><i className="fas fa-external-link-alt"></i> Live Demo</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <img
              src="https://placehold.co/600x400/166088/white?text=CORE+Project"
              alt="Core Project"
            />
            <div className="project-info">
              <h3>Cattle Health Monitoring System</h3>
              <p>
                This is my core project (ECE). This project is done by using ArduinoUNO
                board and Microprocessor Chips.
              </p>
              <div className="project-links">
                <a href="#"><i className="fab fa-github"></i> Code</a>
                <a href="#"><i className="fas fa-external-link-alt"></i> Live Demo</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
