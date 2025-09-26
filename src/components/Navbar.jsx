import React, { useState } from "react";

function Navbar() {
  const [menuActive, setMenuActive] = useState(false);

  return (
    <nav>
      <div className="container nav-container">
        <h2 className="logo">Jonnapalli Sai Krishna</h2>
        <ul className={`nav-links ${menuActive ? "active" : ""}`}>
          <li><a href="#home" onClick={() => setMenuActive(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMenuActive(false)}>About</a></li>
          <li><a href="#skills" onClick={() => setMenuActive(false)}>Skills</a></li>
          <li><a href="#projects" onClick={() => setMenuActive(false)}>Projects</a></li>
          <li><a href="#contact" onClick={() => setMenuActive(false)}>Contact</a></li>
        </ul>
        <div className="menu-toggle" onClick={() => setMenuActive(!menuActive)}>
          <i className="fas fa-bars"></i>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
