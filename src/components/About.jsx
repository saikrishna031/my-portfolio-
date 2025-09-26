import React from "react";
import profileImg from "../assets/sai-profile-img.jpg";
import resumeFile from "../assets/Sai-kirshna-Resume (6).pdf";

function About() {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = resumeFile; // imported file path
    link.download = "sai-krishna-resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title reveal">About Me</h2>
        <div className="about-container reveal">
          <div className="about-img">
            {/* Use imported image */}
            <img src={profileImg} alt="Profile" />
          </div>
          <div className="about-text">
            <p>
              Hello! I'm Sai Krishna, a passionate Electrical student with a strong
              interest in web development and software engineering. I enjoy creating
              innovative solutions and continuously learning new technologies.
            </p>
            <p>
              I'm dedicated to developing my skills and applying my knowledge to
              real-world projects. This portfolio showcases my work and journey as a
              budding developer.
            </p>
            <button onClick={downloadResume} className="btn">
              Download Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
