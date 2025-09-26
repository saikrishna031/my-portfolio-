import React from "react";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content reveal">
        <h1>
          Hi, I'm <span className="highlight">Sai Krishna</span>
        </h1>
        <p>
          A passionate <span className="highlight">Front End Developer</span>
        </p>
        <a href="#projects" className="btn">
          View My Work
        </a>
      </div>
    </section>
  );
}

export default Hero;
