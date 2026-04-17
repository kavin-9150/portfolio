import React from "react";
import "./About.css";

function About() {
  return (
    <div className="about-container">
      <h1 className="about-title">
        Hello, I'm <span className="highlight">KAVIN SARVESH J</span>
      </h1>

      <h3 className="about-sub">
        Full Stack Developer • Java • DSA • MySQL• Python
      </h3>

      <p className="about-description">
        I am a passionate full-stack developer with strong experience in 
        <strong> Java,Python, Data Structures & Algorithms, MySQL, React,</strong> and modern backend logic.
        I focus on building efficient, scalable applications with clean code and user-centric design.
      </p>

      {/* CARDS */}
      <div className="about-cards">
        <div className="about-card">
          <h4>🎓 Education</h4>
          <p>SRM University</p>
        </div>

        <div className="about-card">
          <h4>🎯 Focus Areas</h4>
          <p>Full Stack Development, DSA, Backend Engineering, Cloud Technologies</p>
        </div>

        <div className="about-card">
          <h4>🛠 Tech Stack</h4>
          <p>Java, React, Python, MySQL, MongoDB, Git, Node.js</p>
        </div>
      </div>
    </div>
  );
}

export default About;
