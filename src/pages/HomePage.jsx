import { useEffect, useState } from "react";
import slide1 from "../assets/slide-1.jpg";
import slide2 from "../assets/slide-2.jpg";
import slide3 from "../assets/slide-3.jpg";
import { CONTACT_INFO } from "../contact";

const HERO_SLIDES = [
  {
    code: "001",
    indexLabel: "01 / 03",
    caption: "DESIGN MEETS TECHNOLOGY",
    image: slide1,
    alt: "Sunlit minimalist design studio desk with laptop and travertine stone",
    noteTitle: "Ideas into reality.",
    noteSubtitle: "Built with purpose.",
  },
  {
    code: "002",
    indexLabel: "02 / 03",
    caption: "BRAND & VISUAL SYSTEMS",
    image: slide2,
    alt: "Minimalist brand identity desk with digital interface and paper swatches",
    noteTitle: "Crafted with clarity.",
    noteSubtitle: "Designed to stand out.",
  },
  {
    code: "003",
    indexLabel: "03 / 03",
    caption: "CRAFTED WEB EXPERIENCES",
    image: slide3,
    alt: "Contemporary creative studio interior with arched sunlit windows",
    noteTitle: "Built for growth.",
    noteSubtitle: "Fast, thoughtful, memorable.",
  },
];

export default function HomePage({ onNavigate }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  function handleRouteLink(event, path) {
    event.preventDefault();
    onNavigate(path);
  }

  function showPrevSlide() {
    setActiveSlide(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  }

  function showNextSlide() {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  }

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      className="hero-band"
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="hero-bg-slideshow" aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.code}
            src={slide.image}
            alt=""
            className={`hero-bg-image ${index === activeSlide ? "is-active" : ""}`}
          />
        ))}
        <div className="hero-bg-scrim"></div>
      </div>

      <div className="container hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot"></span>
            CREATIVE THINKING. DIGITAL EXCELLENCE.
          </div>

          <h1>
            We create
            <br />
            digital <i>experiences</i>
            <br />
            that matter.
          </h1>

          <p className="hero-description">
            We help ambitious brands grow through thoughtful design,
            powerful technology, and meaningful digital experiences.
          </p>

          <div className="hero-actions">
            <a
              href="/work"
              className="primary-btn"
              onClick={(event) => handleRouteLink(event, "/work")}
            >
              Explore our work <span>↗</span>
            </a>
            <a
              href="/about"
              className="text-btn"
              onClick={(event) => handleRouteLink(event, "/about")}
            >
              Discover NEXORA <span>→</span>
            </a>
          </div>
        </div>

        <div
          className="hero-visual"
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured studio highlights"
        >
          <div className="visual-header">
            <div className="visual-label">
              SELECTED DIGITAL EXPERIENCE / {currentSlide.code}
            </div>

            <div className="slide-controls">
              <button
                type="button"
                className="slide-arrow"
                aria-label="Previous slide"
                onClick={showPrevSlide}
              >
                ←
              </button>
              <button
                type="button"
                className="slide-arrow"
                aria-label="Next slide"
                onClick={showNextSlide}
              >
                →
              </button>
            </div>
          </div>

          <div className="visual-image">
            {HERO_SLIDES.map((slide, index) => (
              <img
                key={slide.code}
                src={slide.image}
                alt={slide.alt}
                className={`slide-image ${index === activeSlide ? "is-active" : ""}`}
              />
            ))}
            <div className="image-overlay"></div>

            <div className="image-caption">
              <span>{currentSlide.caption}</span>
              <span>{currentSlide.indexLabel}</span>
            </div>
          </div>

          <div className="slide-dots" role="tablist" aria-label="Choose slide">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.code}
                type="button"
                role="tab"
                aria-selected={index === activeSlide}
                aria-label={`Show slide ${index + 1}: ${slide.caption}`}
                className={`slide-dot ${index === activeSlide ? "is-active" : ""}`}
                onClick={() => setActiveSlide(index)}
              />
            ))}
          </div>

          <div className="floating-note">
            <span>✳</span>
            <div>
              <strong>{currentSlide.noteTitle}</strong>
              <small>{currentSlide.noteSubtitle}</small>
            </div>
          </div>
        </div>

        <div className="hero-footer">
          <span>{CONTACT_INFO.studioTag}</span>
          <span>DESIGN · DEVELOP · ELEVATE</span>
        </div>
      </div>
    </section>
  );
}
