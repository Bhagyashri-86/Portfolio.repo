import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <h2 style={{ color: "#38bdf8" }}>
        Bhagyashri Nimbalkar
      </h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <a href="#home" style={linkStyle}>Home</a>
        <a href="#about" style={linkStyle}>About</a>
        <a href="#education" style={linkStyle}>Education</a>
        <a href="#skills" style={linkStyle}>Skills</a>
        <a href="#projects" style={linkStyle}>Projects</a>
        <a href="#certificates" style={linkStyle}>Certificates</a>
        <a href="#contact" style={linkStyle}>Contact</a>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontSize: "15px",
};

export default Navbar;