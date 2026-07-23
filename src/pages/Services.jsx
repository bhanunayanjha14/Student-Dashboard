import "./Page.css";

import {
  FaUserGraduate,
  FaChartLine,
  FaClipboardCheck,
  FaBell,
  FaShieldAlt,
  FaDatabase,
} from "react-icons/fa";

export default function Services() {
  return (
    <section id="services" className="services">

      <div className="services-header">

        <h1>Our Services</h1>

        <p>
          Student Dashboard is designed to simplify academic management by
          providing an interactive, responsive, and user-friendly platform.
          While the current version focuses on a modern frontend experience,
          future updates will introduce powerful backend functionality and
          real-time data management.
        </p>

      </div>

      <div className="services-grid">

        <div className="service-card">
          <FaUserGraduate className="service-icon" />
          <h3>Student Management</h3>
          <p>
            Manage student profiles, academic records, and personal
            information through a clean and organized interface.
          </p>
        </div>

        <div className="service-card">
          <FaClipboardCheck className="service-icon" />
          <h3>Attendance Tracking</h3>
          <p>
            Monitor student attendance with an easy-to-use dashboard and
            real-time attendance overview.
          </p>
        </div>

        <div className="service-card">
          <FaChartLine className="service-icon" />
          <h3>Performance Analytics</h3>
          <p>
            Visualize academic performance using interactive graphs,
            statistics, and progress reports.
          </p>
        </div>

        <div className="service-card">
          <FaBell className="service-icon" />
          <h3>Notifications</h3>
          <p>
            Receive instant announcements, reminders, and important academic
            updates in one place.
          </p>
        </div>

        <div className="service-card">
          <FaShieldAlt className="service-icon" />
          <h3>Secure Authentication</h3>
          <p>
            Future versions will include JWT authentication, role-based
            access, and enhanced application security.
          </p>
        </div>

        <div className="service-card">
          <FaDatabase className="service-icon" />
          <h3>Database Integration</h3>
          <p>
            Backend integration with MongoDB will allow secure storage,
            retrieval, and management of academic data.
          </p>
        </div>

      </div>

      <div className="future-section">

        <h2>Coming Soon</h2>

        <div className="future-grid">

          <div className="future-card">
            📊 Dashboard Analytics
          </div>

          <div className="future-card">
            📄 Report Generation
          </div>

          <div className="future-card">
            📚 Assignment Management
          </div>

          <div className="future-card">
            👨‍🏫 Faculty Portal
          </div>

          <div className="future-card">
            📱 Mobile Responsive Dashboard
          </div>

          <div className="future-card">
            ☁ Cloud Database Support
          </div>

        </div>

      </div>

    </section>
  );
}