import { Link } from "react-router-dom";
import "../styles/Softwares.css";

const highlights = [
  ["01", "Expense tracking", "Keep income and spending organised in one clear dashboard."],
  ["02", "Transaction history", "Review activity and understand where your money goes."],
  ["03", "Spending overview", "Get a simple picture of your finances over time."],
];

function Softwares() {
  return (
    <main className="softwares-page">
      <section className="softwares-hero">
        <div className="hero-badge"><span className="status-dot" />STARREX SOFTWARE</div>
        <h1>Useful software.<br /><span>Built for everyday work.</span></h1>
        <p>Explore practical web applications developed to make everyday tasks clearer, simpler, and easier to manage.</p>
        <a className="softwares-scroll-link" href="#available-software">EXPLORE APPLICATIONS <span>↓</span></a>
      </section>

      <section className="softwares-showcase" id="available-software">
        <div className="softwares-section-heading">
          <div><span className="section-label">AVAILABLE SOFTWARE</span><h2>Made to be <span>useful.</span></h2></div>
          <p>Web-based tools you can access through your browser, without treating them like downloadable digital products.</p>
        </div>

        <article className="software-showcase-card">
          <div className="software-showcase-visual">
            <img src="/Images/expense-manager-pro.jpeg" alt="Expense Manager Pro web application dashboard preview" loading="lazy" />
            <span className="software-image-caption"><i /> APPLICATION PREVIEW</span>
          </div>
          <div className="software-showcase-content">
            <div className="software-showcase-tags"><span>WEB APPLICATION</span><span>PERSONAL FINANCE</span></div>
            <h3>Expense Manager <span>Pro</span></h3>
            <p className="software-showcase-description">Take control of your finances with a clean, simple way to keep track of your money. Monitor income, organise expenses, and get a clearer picture of your spending.</p>
            <div className="software-showcase-features">
              {highlights.map(([number, title, description]) => (
                <div className="software-showcase-feature" key={number}>
                  <span>{number}</span><div><strong>{title}</strong><p>{description}</p></div>
                </div>
              ))}
            </div>
            <div className="software-showcase-bottom">
              <span>Simple finance tracking, in one place.</span>
              <Link to="/contact">Request access <b>↗</b></Link>
            </div>
          </div>
        </article>
      </section>

      <section className="softwares-bottom-cta">
        <span className="section-label">HAVE A SOFTWARE IDEA?</span>
        <h2>Let's build something <span>useful.</span></h2>
        <p>Looking for a tool tailored to your workflow? Tell us what you need.</p>
        <Link to="/contact">Discuss your idea <span>↗</span></Link>
      </section>
    </main>
  );
}

export default Softwares;
