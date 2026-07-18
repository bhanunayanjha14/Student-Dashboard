import "./Page.css";
import { FaReact, FaLaptopCode, FaDatabase, FaChartLine } from "react-icons/fa";

export default function About() {
  return (
    <section className="about">

      <div className="about-header">

        <h1>About Student Dashboard</h1>

        <p>
          Student Dashboard is a modern web application developed to simplify
          academic management and provide a clean, interactive, and responsive
          user experience. This project is currently focused on building a
          professional frontend using React.js, with backend integration and
          database connectivity planned for future development.
        </p>

      </div>

      <div className="about-cards">

        <div className="about-card">
          <FaLaptopCode className="icon" />
          <h3>Modern Frontend</h3>
          <p>
            Built with React.js using reusable components, clean code structure,
            and responsive design principles.
          </p>
        </div>

        <div className="about-card">
          <FaReact className="icon" />
          <h3>Responsive UI</h3>
          <p>
            Designed to work smoothly across desktop, tablet, and mobile devices
            with a modern user interface.
          </p>
        </div>

        <div className="about-card">
          <FaDatabase className="icon" />
          <h3>Future Backend</h3>
          <p>
            Backend development with Node.js, Express.js, MongoDB and secure
            authentication will be integrated in upcoming versions.
          </p>
        </div>

        <div className="about-card">
          <FaChartLine className="icon" />
          <h3>Future Features</h3>
          <p>
            Attendance tracking, marks management, analytics dashboard,
            notifications, reports and student performance monitoring.
          </p>
        </div>

      </div>

      <div className="developer">

        <h2>Developer</h2>

        <p>
          This project is designed and developed by
          <strong> Bhanu Nayan Jha</strong> as a portfolio project to strengthen
          frontend development skills and gradually build a complete
          industry-level Student Management System.
        </p>

      </div>

    </section>
  );
}