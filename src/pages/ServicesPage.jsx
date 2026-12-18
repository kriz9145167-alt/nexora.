const services = [
  {
    number: "01",
    title: "Web Development",
    description:
      "Beautiful, high-performing websites designed to turn visitors into customers.",
    meta: "REACT · NEXT-GEN FRONTENDS · PERFORMANCE",
  },
  {
    number: "02",
    title: "UI / UX Design",
    description:
      "Thoughtful digital experiences that feel effortless and intuitive.",
    meta: "DESIGN SYSTEMS · PROTOTYPING · INTERACTION",
  },
  {
    number: "03",
    title: "Brand Identity",
    description:
      "Distinctive visual identities that make businesses memorable.",
    meta: "ART DIRECTION · TYPOGRAPHY · GUIDELINES",
  },
];

const processSteps = [
  {
    step: "PHASE 01",
    title: "Discover & Define",
    detail: "We align on your audience, positioning, and technical scope before a single pixel is placed.",
  },
  {
    step: "PHASE 02",
    title: "Design & Prototype",
    detail: "Interactive concepts, refined editorial layouts, and cohesive visual systems tested early.",
  },
  {
    step: "PHASE 03",
    title: "Build & Launch",
    detail: "Production-grade code, responsive polish, and smooth handoff built for long-term growth.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="services-section container page-top-section" id="services">
        <div className="section-heading">
          <div>
            <p className="section-label">02 — WHAT WE DO</p>
            <h1>
              Made to make <i>an impact.</i>
            </h1>
          </div>
          <span className="section-side-note">
            STRATEGY / DESIGN / DEVELOPMENT
          </span>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <span className="service-icon">✳</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="card-meta">{service.meta}</span>
              <a href="#contact" aria-label={`Ask about ${service.title}`}>
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="intro-section">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="section-label">HOW WE WORK</p>
              <h2>
                From idea to <i>launch.</i>
              </h2>
            </div>
            <span className="section-side-note">
              TRANSPARENT · COLLABORATIVE
            </span>
          </div>

          <div className="services-grid">
            {processSteps.map((item) => (
              <article className="service-card process-card" key={item.step}>
                <span className="service-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
