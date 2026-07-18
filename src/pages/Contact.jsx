import "./Page.css";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Contact() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-about">

          <h2>Student Dashboard</h2>

          <p>
            Student Dashboard is a modern academic management system
            developed using React.js. This project focuses on creating
            a clean, responsive and scalable frontend while backend
            integration with Node.js and MongoDB is planned for future
            development.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="/">Home</a>

          <a href="/about">About</a>

          <a href="/services">Services</a>

          <a href="/contact">Contact</a>

        </div>

        {/* Contact */}

        <div className="footer-contact">

          <h3>Contact</h3>

          <p>
            <FaEnvelope className="footer-icon" />
            bhanunayanjha2007@gmail.com
          </p>

          <p>
            <FaPhoneAlt className="footer-icon" />
            +91 9318464437
          </p>

          <p>
            <FaMapMarkerAlt className="footer-icon" />
            New Delhi, India
          </p>

        </div>

        {/* Social */}

        <div className="footer-social">

          <h3>Connect With Me</h3>

          <a
            href="https://github.com/bhanunayanjha14"
            target="_blank"
            rel="noreferrer"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://linkedin.com/in/bhanu-nayan-jha-873b25363/"
            target="_blank"
            rel="noreferrer"
          >
            <FaLinkedin />
            LinkedIn
          </a>

          <a
            href="mailto:bhanunayanjha2007@gmail.com"
          >
            <FaEnvelope />
            Email
          </a>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © 2026 Student Dashboard • Designed & Developed by
          <strong> Bhanu Nayan Jha</strong>
        </p>

      </div>

    </footer>
  );
}