import React from "react";
import "./projects.css";

function Projects() {
  const projectList = [
    {
      title: "Airline Reservation System",
      tech: "Java • JDBC • MySQL",
      desc: "A complete airline booking system with seat allocation, ticket booking, cancellation, and admin management.",
    },
    {
      title: "Blood Donation Management System",
      tech: "Django • Python • MySQL",
      desc: "A web platform for managing donors, patients, blood stock and requests with real-time updates.",
    },
    {
      title: "Face Detection System",
      tech: "Python • OpenCV",
      desc: "Real-time face detection and recognition system using webcam and trained image datasets.",
    },
    {
      title: "Calorie Tracker Web App",
      tech: "HTML • CSS • JavaScript • Python",
      desc: "A simple web app that tracks daily calorie intake and shows real-time nutritional values.",
    },
    {
      title: "Online Bookstore System",
      tech: "C • MySQL",
      desc: "A console-based bookstore system for inventory management, book sales, and stock tracking.",
    },
  ];

  return (
    <div className="projects-container">
      <h1 className="projects-title">My Projects</h1>

      <div className="projects-grid">
        {projectList.map((p) => (
          <div key={p.title} className="project-card">
            <h3>{p.title}</h3>
            <p className="project-tech">{p.tech}</p>
            <p className="project-desc">{p.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
