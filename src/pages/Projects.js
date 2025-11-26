import "./Projects.css";
export default function Projects() {
  const projects = [
    { title: "Strava Fitness Data Analysis", tech: "Python | MySQL | Power BI" },
    { title: "Uber Supply & Demand Gap Analysis", tech: "Python | MySQL | Excel"},
    { title: "AgriConnect", tech: "MongoDB | Express.js | React | Node.js" }
  ];

  return (
    <div className="projects">
      <h1>My Projects</h1>
      {projects.map((p, i) => (
        <div className="project-card" key={i}>
          <h2>{p.title}</h2>
          <p>{p.tech}</p>
        </div>
      ))}
    </div>
  );
}
