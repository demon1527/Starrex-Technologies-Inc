import "../styles/Projects.css";
import {Link} from "react-router-dom";

const projects=[
  {
    number:"01",
    title:"The Folds Crochet",
    category:"E-Commerce / Business Website",
    description:"A modern online store showcasing handmade crochet products.",
    tech:["React","Firebase","CSS"],
    status:"Live Project",
    link:"https://thefoldscrochet.com",
    image:"/Images/the-folds-preview.webp",
    mobileImage:"/Images/the-folds-preview-mobile.jpeg"
  },
  {
    number:"02",
    title:"Projexia Hub",
    category:"Web Application / Productivity Platform",
    description:"A web-based platform designed to organise projects, tasks and everyday workflows.",
    tech:["Web Development","Firebase"],
    status:"Live Project",
    link:"https://projexiahub.web.app/",
    image:"/Images/projexiahub-desktop.jpeg",
    mobileImage:"/Images/projexiahub-mobile.jpeg"
  },
  {
    number:"03",
    title:"Expense Tracker Pro",
    category:"Web Application / Personal Finance",
    description:"A smart expense manager with budgets, analytics, savings challenges and loan tracking, installable on any phone.",
    tech:["Web Application","Firebase"],
    status:"Live Project",
    to:"/products",
    image:"/Images/expense-tracker-pro-preview.webp",
    mobileImage:"/Images/expense-tracker-pro-preview.webp"
  },
  {
    number:"04",
    title:"TechBlogsDaily",
    category:"Blog / Content Website",
    description:"A modern technology blog with a custom admin dashboard for publishing and managing articles.",
    tech:["Web Development","Firebase"],
    status:"Coming Soon",
    link:null
  },
  {
    number:"05",
    title:"Arcline Associates",
    category:"Construction Website",
    description:"A professional website for a construction and property business.",
    tech:["Web Development"],
    status:"Under Construction",
    link:null
  },
  {
    number:"06",
    title:"Restaurant Management System",
    category:"Restaurant Software",
    description:"A system for managing menus, orders, customers, and payments.",
    tech:["React","Node.js","MySQL"],
    status:"In Development",
    link:null
  }
];

function Projects(){
  return (
    <main className="projects-page">
      <div className="projects-hero">
        <div className="hero-badge"><span className="status-dot"/>OUR WORK</div>
        <h1>Turning <span>Dreams</span><br/>Into <span>Reality.</span></h1>
        <p>A collection of digital experiences, creative solutions, and technology-driven projects built by Starrex Technologies.</p>
        <div className="projects-buttons">
          <Link to="/contact" className="projects-primary">Want to build your own website? <span>↗</span></Link>
        </div>
      </div>

      <div className="projects-container">
        <div className="projects-section-heading">
          <span className="section-label">SELECTED WORK</span>
          <h2>Projects we've built<span>.</span></h2>
        </div>

        <div className="projects-grid">
          {projects.map(p=>(
            <article className="project-card" key={p.number}>
              <div className={"project-preview "+(p.image?"has-image":"")}>
                {p.image ? (
                  <picture className="project-picture">
                    <source media="(max-width: 600px)" srcSet={p.mobileImage}/>
                    <img
                      src={p.image}
                      alt={p.title+" website preview"}
                      className="project-preview-image"
                      loading="lazy"
                    />
                  </picture>
                ) : (
                  <>
                    <span className="project-preview-number">PROJECT / {p.number}</span>
                    <span className="project-preview-title">{p.title}</span>
                  </>
                )}
                <span className="project-status">{p.status}</span>
              </div>

              <div className="project-info">
                <span className="project-category">{p.category}</span>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tech">
                  {p.tech.map(t=><span key={t}>{t}</span>)}
                </div>
                {p.to ? (
                  <Link to={p.to} className="project-bottom">
                    <span>VIEW IN PRODUCTS</span>
                    <span className="project-arrow">↗</span>
                  </Link>
                ) : p.link ? (
                  <a href={p.link} target="_blank" rel="noopener noreferrer" className="project-bottom">
                    <span>EXPLORE PROJECT</span>
                    <span className="project-arrow">↗</span>
                  </a>
                ) : (
                  <div className="project-bottom">
                    <span>PROJECT DETAILS COMING SOON</span>
                    <span className="project-arrow">↗</span>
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
