import { BUSINESS } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';
import luminaLogo from '../assets/images/Lumina Beauty Studio Logo.png';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="lumina-footer">
      <div className="container">
        <div className="row g-4 pb-4">
          <div className="col-lg-4">
            <div className="d-flex align-items-center gap-2 mb-3">
              <img
                className="footer-brand-logo"
                src={luminaLogo}
                alt={`${BUSINESS.name} logo`}
              />
              <div>
                <div className="font-display fw-bold fs-4 text-white lh-1">
                  {BUSINESS.name}
                </div>
                <div
                  className="text-uppercase fw-bold"
                  style={{ fontSize: '0.66rem', letterSpacing: '0.18em', color: '#D4AF37' }}
                >
                  {BUSINESS.tagline}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.92rem', maxWidth: 320, color: 'rgba(255,255,255,0.75)' }}>
              A calm, modern unisex beauty parlour in Kodambakkam offering hair, skin,
              grooming, spa, and bridal care under one roof.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <div className="footer-heading">Explore</div>
            <ul className="list-unstyled mb-0">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#about" className="footer-link">About</a></li>
              <li><a href="#services" className="footer-link">Services</a></li>
              <li><a href="#gallery" className="footer-link">Gallery</a></li>
              <li><a href="#booking" className="footer-link">Book Appointment</a></li>
            </ul>
          </div>

          <div className="col-6 col-lg-2">
            <div className="footer-heading">Services</div>
            <ul className="list-unstyled mb-0">
              <li><a href="#services" className="footer-link">Men&apos;s Grooming</a></li>
              <li><a href="#services" className="footer-link">Women&apos;s Salon</a></li>
              <li><a href="#services" className="footer-link">Unisex Spa Care</a></li>
              <li><a href="#services" className="footer-link">Bridal &amp; Party Makeup</a></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <div className="footer-heading">Visit &amp; Connect</div>
            <p className="mb-2 d-flex gap-2" style={{ fontSize: '0.92rem' }}>
              <i className="bi bi-geo-alt-fill text-gold mt-1"></i>
              <span>{BUSINESS.addressFull}</span>
            </p>
            <p className="mb-3 d-flex gap-2 align-items-center" style={{ fontSize: '0.92rem' }}>
              <i className="bi bi-whatsapp text-gold"></i>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white text-decoration-none fw-semibold"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <a
              href="#booking"
              className="btn btn-lumina-gold btn-sm px-4 py-2"
              id="footer-book-btn"
            >
              Book Appointment
            </a>
          </div>
        </div>

        <hr className="footer-divider my-3" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small" style={{ color: 'rgba(255,255,255,0.68)' }}>
          <div>&copy; {CURRENT_YEAR} {BUSINESS.name}. All rights reserved.</div>
          <div>Rangarajapuram, Kodambakkam, Chennai</div>
        </div>
      </div>
    </footer>
  );
}
