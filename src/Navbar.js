import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar({ children }) {
  return (
    <>
      <nav className="navbar">
        <h1> Portfolio </h1>
        <ul>
          <li><Link to="/">About</Link></li>
          <li><Link to="/Projects">Projects</Link></li>
          <li><Link to="/Certification">Certification</Link></li>
          <li><Link to="/Contact">Contact</Link></li>
        </ul>
      </nav>
      <div>{children}</div>
    </>
  );
}
export default Navbar;
