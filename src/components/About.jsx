import React from "react";
import profile from "../assets/photo.png";

function About() {
  return (
    <section
      id="about"
      style={{
        padding: "80px 20px",
        display: "flex",
        justifyContent: "center",
        backgroundColor: "#f8fafc",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          maxWidth: "1000px",
          width: "100%",
          borderRadius: "20px",
          padding: "40px",
          display: "flex",
          alignItems: "center",
          gap: "40px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        {/* Image */}
        <div>
          <img
            src={profile}
            alt="Profile"
            style={{
              width: "260px",
              borderRadius: "20px",
              objectFit: "cover",
            }}
          />
        </div>

        {/* Text */}
        <div style={{ textAlign: "left" }}>
          <h2
            style={{
              fontSize: "32px",
              marginBottom: "20px",
              color: "#1e293b",
            }}
          >
            About Me
          </h2>

          <p
            style={{
              fontSize: "17px",
              color: "#475569",
              lineHeight: "1.7",
              marginBottom: "25px",
            }}
          >
            I am Bhagyashri, a passionate Web Developer focused on building
            responsive and modern web applications using React, JavaScript,
            HTML, and CSS.
          </p>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "12px 25px",
              backgroundColor: "#2563eb",
              color: "#ffffff",
              textDecoration: "none",
              borderRadius: "8px",
              fontWeight: "600",
              display: "inline-block",
            }}
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;