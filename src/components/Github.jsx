import { useEffect, useState } from "react";

function Github() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("https://api.github.com/users/Bhagyashri-86/repos")
      .then((response) => response.json())
      .then((data) => setRepos(data.slice(0, 6)));
  }, []);

  return (
    <section className="github-section">
      <h2>My GitHub Projects</h2>

      <div className="repo-grid">
        {repos.map((repo) => (
          <div className="repo-card" key={repo.id}>
            <h3>{repo.name}</h3>
            {repo.description && <p>{repo.description}</p>}
            <a href={repo.html_url} target="_blank">
              View Project
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Github;