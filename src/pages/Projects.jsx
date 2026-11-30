import "../styles/Projects.css";
import { Link } from "react-router-dom";

const projects = [
  {
    number: "01",
    title: "The Folds Crochet",
    category: "E-Commerce / Business Website",
    description:
      "A modern business website designed to showcase handmade crochet products and create a smooth browsing experience.",
    tech: ["React", "Firebase", "CSS"],
    status: "Live Project",
    link: "https://thefoldscrochet.com",
    image: "/Images/the-folds-preview.webp",
  },
  {
    number: "02",
    title: "Arcline Associates",
    category: "Architecture & Construction Website",
    description: "Project under construction.",
    tech: [],
    status: "Under Construction",
    link: null,
  },
  {
    number: "03",
    title: "Restaurant Management System",
    category: "Restaurant Management Software",
    description:
      "A restaurant management website designed to manage menu items, orders, customer records, and payments. Currently in development.",
    tech: ["React", "Node.js", "MySQL"],
    status: "In Development",
    link: null,
  },
];

function Projects() {
  return (
    <main className="projects-page">
      <div className="projects-hero">
        <div className="hero-badge"><span className="status-dot" />OUR WORK</div>
        <h1>
          Turning
          <span> Dreams </span>
          <br/>
          Into
          
          <span> Reality.</span>
        </h1>
        <p>
          A collection of digital experiences, creative solutions and
          technology-driven projects built by Starrex Technologies.
        </p>

        <div className="projects-buttons">
          <Link to="/contact" className="projects-primary">
            Wanna build your own website?
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>


        

      <div className="projects-container">
        <div className="projects-section-heading">
          <span className="section-label">WEBSITES</span>
          <h2>
            Projects we have built<span>.</span>
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div
                className={`project-preview ${project.image ? "has-image" : ""}`}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.title} website preview`}
                    className="project-preview-image"
                    loading="lazy"
                  />
                ) : (
                  <>
                    <span className="project-preview-number">
                      PROJECT / {project.number}
                    </span>
                    <span className="project-preview-title">
                      {project.title}
                    </span>
                  </>
                )}
                <span className="project-status">{project.status}</span>
              </div>

              <div className="project-info">
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                {project.tech.length > 0 && (
                  <div className="project-tech" aria-label="Technologies used">
                    {project.tech.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                )}

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-bottom"
                    aria-label={`Visit ${project.title} (opens in a new tab)`}
                  >
                    <span>EXPLORE PROJECT</span>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <div className="project-bottom">
                    <span>PROJECT DETAILS COMING SOON</span>
                    <span className="project-arrow" aria-hidden="true">↗</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Projects;