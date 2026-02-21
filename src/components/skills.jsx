import React from "react";

function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      skills: "Python, C, C++, SQL, HTML, CSS, JavaScript, React",
    },
    {
      title: "Libraries & Frameworks",
      skills: "Pandas, NumPy, Matplotlib, Seaborn, Django",
    },
    {
      title: "Data Visualization",
      skills: "Power BI, Excel",
    },
    {
      title: "Tools",
      skills: "Jupyter Notebook, VS Code, Anaconda",
    },
    {
      title: "Operating Systems",
      skills: "Linux, Windows",
    },
    {
      title: "Networking",
      skills:
        "TCP/IP, DNS, DHCP, Subnetting, CIDR, Routing, VPN, Load Balancing, Firewall Basics",
    },
  ];

  return (
    <section id="skills" style={{ padding: "80px 20px", background: "#f1f5f9" }}>
      <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
        Technical Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "25px",
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        {skillCategories.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#ffffff",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 8px 20px rgba(0,0,0,0.05)",
            }}
          >
            <h3 style={{ marginBottom: "10px", color: "#1e293b" }}>
              {item.title}
            </h3>
            <p style={{ color: "#475569" }}>{item.skills}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;