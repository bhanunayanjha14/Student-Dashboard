import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="Navbar-logo">
        Student Dashboard
      </div>

      <div className="menu" onClick={toggleMenu}>
        <div className="menu-icon"></div>
        <div className="menu-icon"></div>
        <div className="menu-icon"></div>
      </div>

      <ul className={isMenuOpen ? "navbar-links active" : "navbar-links"}>
        <li>
  <a href="#home">Home</a>
</li>

<li>
  <a href="#about">About</a>
</li>

<li>
  <a href="#services">Services</a>
</li>

<li>
  <a href="#contact">Contact</a>
</li>
      </ul>
    </nav>
  );
}