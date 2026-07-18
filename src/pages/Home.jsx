import React from "react";
import "./Home.css";

const Home = () => {

  const today = new Date();

  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const hour = today.getHours();

  let greeting = "Good Evening 🌙";

  if (hour < 12) greeting = "Good Morning ☀️";
  else if (hour < 17) greeting = "Good Afternoon 🌤️";

  return (
    <div className="home">

      {/* ================= Welcome ================= */}

      <div className="welcome-card">

        <div>
          <h1>
            {greeting}
          </h1>

          <h2>
            Welcome, <span>Bhanu 👋</span>
          </h2>

          <p>{formattedDate}</p>
        </div>

        <div className="semester-card">
          <h3>Current Semester</h3>
          <h1>3rd</h1>
        </div>

      </div>


      {/* ================= Subjects ================= */}

      <div className="subjects-section">

        <h2 className="section-title">
          Current Subjects
        </h2>

        <div className="subjects-grid">

          <div className="subject-card">
            <h3>🐍 Python Programming</h3>
            <p>Core Programming Subject</p>
          </div>

          <div className="subject-card">
            <h3>🤖 AI / ML Lab</h3>
            <p>Practical Laboratory</p>
          </div>

          <div className="subject-card">
            <h3>🗄️ DBMS</h3>
            <p>Database Management System</p>
          </div>

        </div>

      </div>


      {/* ================= Course Progress ================= */}

      <div className="progress-section">

        <h2 className="section-title">
          Course Progress
        </h2>

        <div className="progress-card">

          <div className="progress-item">

            <div className="progress-info">
              <span>Python Programming</span>
              <span>82%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: "82%" }}
              ></div>
            </div>

          </div>


          <div className="progress-item">

            <div className="progress-info">
              <span>AI / ML Lab</span>
              <span>67%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: "67%" }}
              ></div>
            </div>

          </div>


          <div className="progress-item">

            <div className="progress-info">
              <span>DBMS</span>
              <span>74%</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: "74%" }}
              ></div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;