import React from "react";

function Projects() {
  return (
    <section id="projects" style={{ padding: "80px 20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
        Projects
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <ProjectCard
          title="Retail Sales Analysis"
          description="Data cleaning, KPI tracking, and interactive Power BI dashboard creation."
        />

        <ProjectCard
          title="Fake News Detection"
          description="Built ML model using TF-IDF and Logistic Regression for news classification."
        />

        <ProjectCard
          title="Car Rental Management System"
          description="Python + MySQL based booking system with CRUD and billing automation."
        />
      </div>
    </section>
  );
}

function ProjectCard({ title, description }) {
  return (
    <div
      style={{
        background: "#ffffff",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.06)",
      }}
    >
      <h3 style={{ marginBottom: "15px", color: "#1e293b" }}>{title}</h3>
      <p style={{ color: "#475569" }}>{description}</p>
    </div>
  );
}

export default Projects;