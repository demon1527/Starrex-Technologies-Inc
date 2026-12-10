import { Link } from "react-router-dom";
import "../styles/HomeLanding.css";

const capabilities = [
  ["01", "Designed around your business", "A clear structure and experience shaped around your goals, audience, and brand."],
  ["02", "Responsive on every screen", "Thoughtful layouts that work smoothly across phones, tablets, laptops, and desktops."],
  ["03", "Built for real users", "Straightforward navigation and purposeful interactions that make every visit easier."],
  ["04", "Performance-minded", "Lean, considered implementation with speed and usability in mind."],
  ["05", "Ready to be discovered", "SEO-friendly foundations that help search engines understand your website."],
  ["06", "Made to grow", "Maintainable solutions planned with your next stage of business in mind."],
];

const steps = [
  ["01", "Tell us the idea", "Share your goals, the problem you want to solve, and what success looks like."],
  ["02", "Shape the plan", "We clarify the scope, priorities, and direction before development begins."],
  ["03", "Build it together", "We develop the solution and keep the work focused on your agreed goals."],
  ["04", "Review and launch", "We refine the details, test the experience, and prepare your project for launch."],
];

const faqs = [
  ["What does Starrex Technologies do?", "We provide web development and software development, including business websites, e-commerce experiences, custom applications, and workflow-focused tools."],
  ["How do I get a project started?", "Use our contact page to tell us about your idea, the service you need, and any important requirements. We'll use that information to start the conversation."],
  ["How much does a website or software project cost?", "Pricing depends on the scope, features, and complexity. Share your requirements with us and we can discuss a suitable direction and estimate."],
  ["How long does development take?", "Timelines depend on the size and requirements of the project. We'll discuss the scope and expected schedule before work begins."],
  ["Can you build something tailored to my business?", "Yes. We can shape websites and software around your business goals, workflows, audience, and required features."],
  ["Do you work with clients remotely?", "Yes. Project discussions and collaboration can be handled online, so you can get in touch wherever you're based."],
];

function HomeLanding() {
  return (
    <div className="home-landing">
      <section className="home-proof section-wrap" aria-labelledby="home-proof-title">
        <div className="home-proof-heading">
          <span className="section-label">A LITTLE PROOF, NOT JUST PROMISES</span>
          <h2 id="home-proof-title">Real work. <span>Clear intent.</span></h2>
          <p>We believe the best way to introduce our work is to show what we're building.</p>
        </div>
        <div className="home-proof-grid">
          <article className="home-proof-feature">
            <div className="home-proof-image"><img src="/Images/the-folds-preview.webp" alt="The Folds Crochet website preview" loading="lazy" /></div>
            <div className="home-proof-caption"><div><span>LIVE PROJECT · 01</span><h3>The Folds Crochet</h3><p>E-commerce / Business Website</p></div><a href="https://thefoldscrochet.com" target="_blank" rel="noopener noreferrer" aria-label="Visit The Folds Crochet website">↗</a></div>
          </article>
          <div className="home-proof-side">
            <article><span className="home-proof-index">02 / IN DEVELOPMENT</span><h3>Business software</h3><p>Practical tools and systems designed around real operational needs.</p><Link to="/projects">Explore projects ↗</Link></article>
            <article><span className="home-proof-index">03 / OUR APPROACH</span><h3>Built with purpose</h3><p>Every project starts with understanding the goal—not simply writing code.</p><Link to="/about">Get to know Starrex ↗</Link></article>
          </div>
        </div>
        <div className="home-proof-foot"><span>ONE LIVE WEBSITE FEATURED</span><span>MORE WORK IN PROGRESS</span><Link to="/projects">VIEW ALL PROJECTS ↗</Link></div>
      </section>

      <section className="home-problem section-wrap">
        <div className="home-problem-copy"><span className="section-label">THE CHALLENGE</span><h2>Your business has a vision. <span>Does your technology support it?</span></h2></div>
        <div className="home-problem-list">
          <p>A website that feels outdated can make a great business harder to trust.</p>
          <p>Disconnected processes can turn simple everyday work into unnecessary effort.</p>
          <p>Off-the-shelf solutions don't always fit the way your business actually works.</p>
          <div className="home-problem-answer">You don't need more digital noise. <strong>You need the right solution.</strong></div>
        </div>
      </section>

      <section className="home-solutions section-wrap" id="home-solutions">
        <div className="home-section-heading"><span className="section-label">WHAT WE BUILD</span><h2>Technology with <span>purpose.</span></h2><p>Two focused services. One goal: make technology work better for your business.</p></div>
        <div className="home-solution-grid">
          <article className="home-solution-card home-solution-web"><span className="home-solution-number">01 / WEB DEVELOPMENT</span><div className="home-solution-art" aria-hidden="true"><div className="home-browser"><div className="home-browser-bar"><i/><i/><i/></div><div className="home-browser-content"><b/><span/><span/><em/></div></div></div><h3>Websites that move your business forward.</h3><p>Modern, responsive websites and online stores that communicate your value and give customers a better way to connect with you.</p><ul><li>Business and brand websites</li><li>E-commerce experiences</li><li>Responsive UI and UX</li></ul><Link to="/services">Explore web development ↗</Link></article>
          <article className="home-solution-card home-solution-software"><span className="home-solution-number">02 / SOFTWARE DEVELOPMENT</span><div className="home-solution-art" aria-hidden="true"><div className="home-code-card"><span>STARREX / SYSTEM</span><b>01&nbsp; &lt;workflow /&gt;</b><b>02&nbsp; automate(tasks)</b><b>03&nbsp; connect(data)</b><i>●&nbsp; SYSTEM READY</i></div></div><h3>Software shaped around the way you work.</h3><p>Custom applications, business tools, and connected workflows that simplify processes and solve specific problems.</p><ul><li>Custom business applications</li><li>Workflow automation</li><li>Dashboards and management tools</li></ul><Link to="/software-development">Explore software development ↗</Link></article>
        </div>
      </section>

      <section className="home-capabilities section-wrap">
        <div className="home-section-heading"><span className="section-label">THE STARREX APPROACH</span><h2>Good technology is more than <span>good looks.</span></h2><p>We pay attention to the details that make a digital solution useful, clear, and ready for what comes next.</p></div>
        <div className="home-capability-grid">{capabilities.map(([number,title,description])=><article className="home-capability" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><i aria-hidden="true">↗</i></article>)}</div>
      </section>

      <section className="home-process section-wrap">
        <div className="home-section-heading"><span className="section-label">HOW IT WORKS</span><h2>From first conversation <span>to launch.</span></h2><p>A straightforward process that keeps the project clear at every stage.</p></div>
        <div className="home-process-grid">{steps.map(([number,title,description])=><article key={number}><span>{number}</span><div className="home-process-line"/><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="home-faq section-wrap">
        <div className="home-faq-heading"><span className="section-label">GOOD QUESTIONS</span><h2>Before we <span>get started.</span></h2><p>A few things you might want to know before bringing us your idea.</p><Link to="/contact">Still have a question? Talk to us ↗</Link></div>
        <div className="home-faq-list">{faqs.map(([question,answer])=><details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="home-final-cta"><div className="home-final-orbit" aria-hidden="true"/><div className="home-final-content"><span className="section-label">YOUR NEXT MOVE STARTS HERE</span><h2>Your idea deserves <span>to go further.</span></h2><p>Tell us what you're planning. We'll help you explore the right website or software solution to bring it to life.</p><Link to="/contact">Start Your Project <span aria-hidden="true">↗</span></Link><small>HAVE A QUESTION FIRST? <a href="mailto:starrextechnologies@gmail.com">EMAIL OUR TEAM</a></small></div></section>
    </div>
  );
}

export default HomeLanding;
