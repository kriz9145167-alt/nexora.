const projects = [
  {
    number: "01",
    category: "WEB PLATFORM · UI/UX",
    title: "Atelier Botanica",
    description:
      "An editorial e-commerce flagship blending warm tactile storytelling with a fast, frictionless checkout flow.",
  },
  {
    number: "02",
    category: "BRAND IDENTITY · WEB",
    title: "Kova Architecture",
    description:
      "A calm, grid-driven digital portfolio crafted to showcase spatial photography and studio monographs.",
  },
  {
    number: "03",
    category: "PRODUCT DESIGN · SYSTEM",
    title: "Pulse Analytics",
    description:
      "A unified web dashboard and design language turning complex operational metrics into clear daily decisions.",
  },
];

export default function WorkPage() {
  return (
    <>
      <section className="work-section page-hero-band" id="work">
        <div className="container work-content">
          <p className="section-label">03 — SELECTED WORK</p>
          <div className="work-heading">
            <h1>
              Built with vision.
              <br />
              <i>Made to stand out.</i>
            </h1>
            <p>
              Every project begins with an idea.
              We turn it into something extraordinary.
            </p>
          </div>

          <div className="work-image">
            <img
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&q=85"
              alt="Modern digital analytics website on a laptop"
            />
            <span>CREATIVE DIGITAL EXPERIENCES ↗</span>
          </div>
        </div>
      </section>

      <section className="services-section container">
        <div className="section-heading">
          <div>
            <p className="section-label">RECENT CASE STUDIES</p>
            <h2>
              Crafted for <i>clarity.</i>
            </h2>
          </div>
          <span className="section-side-note">
            WEB · BRAND · PRODUCT
          </span>
        </div>

        <div className="services-grid">
          {projects.map((project) => (
            <article className="service-card" key={project.number}>
              <span className="service-number">
                {project.number} · {project.category}
              </span>
              <span className="service-icon">✳</span>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <a href="#contact" aria-label={`Inquire about ${project.title}`}>
                ↗
              </a>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
