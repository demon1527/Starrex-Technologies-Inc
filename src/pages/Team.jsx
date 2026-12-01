
import founderPhoto from "../assets/AH.webp";
import { Link } from "react-router-dom";
import "../styles/Team.css";

// Placeholder team members
const placeholders = [
  {
    number: "02",
    role: "Team Member",
    copy: "Profile details and role coming soon.",
  },
  {
    number: "03",
    role: "Team Member",
    copy: "Profile details and role coming soon.",
  },
  {
    number: "04",
    role: "Team Member",
    copy: "Profile details and role coming soon.",
  },
];

function Team() {
  return (
    <main className="team-page">
      {/* Hero Section */}
      <section className="team-hero">
        <p className="team-eyebrow">THE PEOPLE BEHIND STARREX</p>

        <h1>
          Built by people.
          <br />
          <span>Driven by ideas.</span>
        </h1>

        <p className="team-intro">
          A team of curious minds working together to turn ideas into useful
          digital experiences and software.
        </p>
      </section>

      {/* Founder Section */}
      <section className="team-founder-section">
        <div className="team-section-heading">
          <p className="team-eyebrow">01 / LEADERSHIP</p>
          <h2>
            Meet the <span>Founder</span>
          </h2>
        </div>

        <article className="team-founder-card">
          <div
            className="team-founder-portrait"
            aria-label="Founder portrait"
          >
            <img
              src={founderPhoto}
              alt="Abdul Hadi, CEO and Founder of Starrex Technologies"
              width="1152"
              height="1536"
              loading="eager"
              decoding="async"
            />

            <small>FOUNDER</small>
          </div>

          <div className="team-founder-info">
            <p className="team-card-label">CEO &amp; FOUNDER</p>

            <h3>Abdul Hadi</h3>

            <p>
              Building Starrex Technologies with a vision to create meaningful
              digital experiences through web development and software
              solutions.
            </p>

            <Link to="/contact" className="team-card-link">
              Connect with Starrex <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </article>
      </section>

      {/* Team Members Section */}
      <section className="team-members-section">
        <div className="team-section-heading">
          <p className="team-eyebrow">02 / COLLABORATORS</p>

          <h2>
            The <span>Team</span>
          </h2>

          <p>Good ideas get better when they're built together.</p>
        </div>

        <div className="team-grid">
          {placeholders.map((member) => (
            <article className="team-member-card" key={member.number}>
              <div className="team-member-placeholder">
                <span>✦</span>
                <small>TEAM PROFILE COMING SOON</small>
              </div>

              <div className="team-member-details">
                <p className="team-card-label">
                  {member.number} / TEAM
                </p>

                <h3>{member.role}</h3>

                <p>{member.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Call To Action Section */}
      <section className="team-cta">
        <p className="team-eyebrow">HAVE AN IDEA?</p>

        <h2>
          Let's build something <span>together.</span>
        </h2>

        <Link to="/contact" className="team-cta-button">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}

export default Team;
