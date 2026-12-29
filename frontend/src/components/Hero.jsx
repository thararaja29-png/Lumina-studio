import heroSalonImg from '../assets/images/hero-salon.jpg';
import { BUSINESS } from '../data/business';

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section"
      style={{ backgroundImage: `url(${heroSalonImg})` }}
      aria-label="Welcome to Lumina Studio"
    >
      <div className="hero-overlay" aria-hidden="true"></div>
      <div className="container">
        <div className="hero-content fade-in-up">
          <div className="hero-kicker">Unisex Beauty Salon &bull; Kodambakkam</div>
          <h1 className="hero-title">
            Refined Hair, Skin &amp; Grooming Crafted Around You
          </h1>
          <p className="hero-subtitle">
            Step into a calm, modern studio in the heart of Rangarajapuram, Chennai.
            From precision cuts and soothing hair spas to radiant bridal artistry —
            every service is thoughtfully personalised.
          </p>

          <div className="d-flex flex-wrap gap-3">
            <a
              href="#booking"
              className="btn btn-lumina-gold d-inline-flex align-items-center gap-2"
              id="hero-book-appointment-btn"
            >
              <i className="bi bi-calendar2-heart"></i>
              <span>Book Appointment</span>
            </a>
            <a
              href="#services"
              className="btn btn-lumina-outline-light d-inline-flex align-items-center gap-2"
              id="hero-explore-services-btn"
            >
              <span>Explore Services</span>
              <i className="bi bi-arrow-down-right"></i>
            </a>
          </div>

          <div className="hero-meta">
            <span className="d-inline-flex align-items-center gap-2">
              <i className="bi bi-geo-alt-fill"></i>
              {BUSINESS.addressShort}
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <i className="bi bi-whatsapp"></i>
              {BUSINESS.phoneDisplay}
            </span>
            <span className="d-inline-flex align-items-center gap-2">
              <i className="bi bi-people-fill"></i>
              Men &bull; Women &bull; Unisex
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
