import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-container">
      <h1>Contact Me</h1>

      <div className="contact-box">

        {/* Email */}
        <div className="contact-item">
          <span>📧 Email:</span>
          <a href="mailto:kavinsarvesh726@gmail.com">
            kavinsarvesh726@gmail.com
          </a>
        </div>

        {/* Phone */}
        <div className="contact-item">
          <span>📱 Phone:</span>
          <a href="tel:9150448153"> 9150448153</a>
        </div>

        {/* LinkedIn */}
        <div className="contact-item">
          <span>🔗 LinkedIn:</span>
          <a
            href="https://www.linkedin.com/in/kavin-sarvesh-2430132b2?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            target="_blank"
            rel="noopener noreferrer"
          >
            View My LinkedIn Profile
          </a>
        </div>

        {/* GitHub */}
        <div className="contact-item">
          <span>💻 GitHub:</span>
          <a
            href="https://github.com/kavin-9150"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/kavin-9150
          </a>
        </div>

      </div>

      <p className="footer-note">
        Feel free to contact me for collaborations, projects, or opportunities!
      </p>
    </div>
  );
}

export default Contact;
