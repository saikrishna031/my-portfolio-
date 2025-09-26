import React from "react";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h2>Get In Touch</h2>
      <div className="contact-container">
        <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p>
        <a href="mailto:your.email@example.com" className="btn">Send Me an Email</a>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/sai-krishna-b741b8269" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-linkedin"></i>
          </a>
          <a href="https://github.com/saikrishna031" target="_blank" rel="noopener noreferrer">
            <i className="fab fa-github"></i>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
