import { CONTACT_INFO } from "../contact";

const pillars = [
  {
    number: "01",
    title: "Purpose-Led Strategy",
    description:
      "Every engagement begins with clarity—aligning brand positioning, audience insight, and measurable goals.",
  },
  {
    number: "02",
    title: "Craft & Precision",
    description:
      "From typography to micro-interactions, we obsess over every detail so products feel calm and intentional.",
  },
  {
    number: "03",
    title: "Built to Evolve",
    description:
      "Clean, modern architectures that stay fast, accessible, and effortless to scale as your business grows.",
  },
];

export default function AboutPage({ onNavigate }) {
  function handleRouteLink(event, path) {
    event.preventDefault();
    onNavigate(path);
  }

  return (
    <>
      <section className="intro-section page-hero-band" id="about">
        <div className="container intro-content">
          <p className="section-label">01 — WHO WE ARE</p>
          <h1>
            Not just another studio.
            <br />
            We're your <i>digital partner.</i>
          </h1>
          <p>
            NEXORA is an independent digital studio focused on creating
            remarkable websites, distinctive identities, and digital
            experiences that help businesses move forward.
          </p>

          <div className="hero-actions">
            <a
              href="/services"
              className="primary-btn"
              onClick={(event) => handleRouteLink(event, "/services")}
            >
              View our services <span>↗</span>
            </a>
            <a
              href="/work"
              className="text-btn"
              onClick={(event) => handleRouteLink(event, "/work")}
            >
              See selected work <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="services-section container">
        <div className="section-heading">
          <div>
            <p className="section-label">OUR PRINCIPLES</p>
            <h2>
              Guided by <i>intention.</i>
            </h2>
          </div>
          <span className="section-side-note">
            {CONTACT_INFO.studioTag}
          </span>
        </div>

        <div className="services-grid">
          {pillars.map((pillar) => (
            <article className="service-card" key={pillar.number}>
              <span className="service-number">{pillar.number}</span>
              <span className="service-icon">✳</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
