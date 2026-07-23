import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about-container">

      {/* Hero Section */}
      <section className="about-hero">
        <h1>About Student Dashboard 🎓</h1>

        <p>
          Welcome to Student Dashboard, a smart platform designed to make
          student life easier, organized and more productive 🚀.
        </p>
      </section>


      {/* Introduction */}
      <section className="about-section">

        <h2>👨‍💻 About Me</h2>

        <p>
          Hello, I am <b>Bhanu Nayan Jha</b>, a passionate Computer Science
          student and aspiring Software Developer 💻.
        </p>

        <p>
          I created this Student Dashboard project with the vision of building
          a modern platform where students can easily manage their academic
          performance, track progress and improve their learning journey 📚.
        </p>

        <p>
          This dashboard provides students with a centralized place to view
          important academic information, analyze performance and make better
          decisions based on data 📊.
        </p>

        <p>
          My goal behind this project is to combine Web Development,
          Data Analytics and Artificial Intelligence to create useful
          solutions for students and educational platforms 🤖.
        </p>

        <p>
          I am continuously improving my skills in Full Stack Development,
          Artificial Intelligence and Machine Learning to build scalable
          and innovative applications for the future 🌟.
        </p>

      </section>



      {/* Features */}
      <section className="about-section">

        <h2>✨ What This Dashboard Provides</h2>

        <div className="feature-grid">

          <div className="feature-card">
            📊 Performance Tracking
          </div>

          <div className="feature-card">
            📚 Academic Management
          </div>

          <div className="feature-card">
            📈 Data Visualization
          </div>

          <div className="feature-card">
            🎯 Student Growth Analysis
          </div>

        </div>

      </section>



      {/* Technology Stack */}
      <section className="about-section">

        <h2>🛠 Technology Stack</h2>


        <div className="tech-box">

          <h3>Frontend Development 🎨</h3>

          <ul>
            <li>React.js</li>
            <li>HTML5</li>
            <li>CSS3</li>
          </ul>


          <h3>Backend Development ⚙️</h3>

          <ul>
            <li>Node.js</li>
            <li>Express.js</li>
          </ul>



          <h3>Database 🗄️</h3>

          <ul>
            <li>MongoDB</li>
          </ul>



          <h3>Analytics 📊</h3>

          <ul>
            <li>Chart.js</li>
          </ul>



          <h3>AI Features 🤖</h3>

          <ul>
            <li>Machine Learning</li>
          </ul>

        </div>


        <p className="future-text">

          In the future, I plan to integrate advanced AI features,
          intelligent recommendations, automated performance analysis
          and personalized learning suggestions to make this platform
          smarter and more helpful for students 🚀.

        </p>


      </section>



      {/* Social Section */}
      <section className="about-section contact">

        <h2>🌐 Connect With Me</h2>


        <p>
          Feel free to connect with me and explore my projects.
        </p>


        <div className="social-links">

          <a 
          href="https://www.linkedin.com/in/bhanu-nayan-jha-873b25363/"
          target="_blank"
          rel="noreferrer">
            🔗 LinkedIn
          </a>


          <a href="mailto:bhanunayanjha2007email@gmail.com">
            📧 Email
          </a>


          <a href="tel:+91 9318464437">
            📱 Contact
          </a>


        </div>


      </section>



      {/* Footer */}
      <footer>

        © 2026 Student Dashboard  
        <br/>
        All Rights Reserved.

      </footer>


    </section>
  );
};


export default About;