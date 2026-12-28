import { Link } from "react-router-dom";
import "../styles/SoftwareDevelopment.css";

const capabilities = [
  { number: "01", title: "Custom business software", text: "Purpose-built applications shaped around your operations, helping your team work with less friction.", tags: ["Internal tools", "Management systems", "Dashboards"] },
  { number: "02", title: "Web applications", text: "Responsive browser-based experiences that make useful functionality accessible wherever work happens.", tags: ["Interactive platforms", "Client portals", "Web apps"] },
  { number: "03", title: "Automation & integrations", text: "Connected workflows that reduce repetitive tasks and help the tools you already use work together.", tags: ["Process automation", "API integrations", "System connections"] },
];
const stages = [
  ["01", "Discover", "Understand the challenge, the people using the solution, and what success should look like."],
  ["02", "Plan", "Define the essential features, technical direction, and a practical development roadmap."],
  ["03", "Build", "Develop in focused stages, keeping usability, performance, and maintainability in view."],
  ["04", "Refine", "Test the experience, improve the details, and prepare the solution for real-world use."],
];

function SoftwareDevelopment() {
  return (
    <main className="software-page software-redesign">
      <section className="software-redesign-hero">
        <div className="software-redesign-copy">
          <div className="hero-badge"><span className="status-dot" />SOFTWARE DEVELOPMENT</div>
          <h1>We turn complex<br /><span>work into simple</span><br />software.</h1>
          <p>From custom business tools to connected web applications, we build software around real problems and the way people actually work.</p>
          <div className="software-hero-actions">
            <Link to="/contact" className="software-button">Start a project <span>↗</span></Link>
            <a href="#our-approach" className="software-secondary-link">See how we work <span>↓</span></a>
          </div>
        </div>
        <div className="software-redesign-art" aria-hidden="true">
          <div className="software-art-orbit orbit-one" /><div className="software-art-orbit orbit-two" />
          <div className="software-art-core"><span>ST</span><small>SOFTWARE<br />ENGINEERING</small></div>
          <div className="software-art-chip chip-one">BUILT AROUND YOU</div>
          <div className="software-art-chip chip-two">IDEA → SOLUTION</div>
          <div className="software-art-index">ST / 02<br /><b>THOUGHTFUL<br />ENGINEERING</b></div>
        </div>
      </section>

      <section className="software-redesign-intro" id="our-approach">
        <div><span className="section-label">WHAT WE DO</span><h2>Technology with<br /><span>a clear purpose.</span></h2></div>
        <p>Good software is not about adding more features. It is about removing friction, making information easier to use, and giving people tools that help them move forward.</p>
      </section>

      <section className="software-capabilities">
        {capabilities.map((item) => (
          <article className="software-capability" key={item.number}>
            <div className="software-capability-top"><span>{item.number} / CAPABILITY</span><span>↗</span></div>
            <h3>{item.title}</h3><p>{item.text}</p>
            <div className="software-capability-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </section>

      <section className="software-process-redesign">
        <div className="software-process-redesign-heading"><span className="section-label">A CLEAR PROCESS</span><h2>From challenge<br /><span>to solution.</span></h2></div>
        <div className="software-process-redesign-grid">
          {stages.map(([number, title, description]) => (
            <article className="software-process-redesign-step" key={number}>
              <span>{number}</span><div><h3>{title}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="software-redesign-cta">
        <span className="section-label">LET'S BUILD WITH PURPOSE</span>
        <h2>Have a challenge<br /><span>we can help solve?</span></h2>
        <p>Tell us what is slowing you down. We’ll explore a practical software solution together.</p>
        <Link to="/contact" className="software-button">Talk to our team <span>↗</span></Link>
      </section>
    </main>
  );
}

export default SoftwareDevelopment;
