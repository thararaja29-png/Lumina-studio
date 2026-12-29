import { useEffect, useState } from 'react';
import { BUSINESS } from '../data/business';
import luminaLogo from '../assets/images/Lumina Beauty Studio Logo.png';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ selectedCount }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    const collapseEl = document.getElementById('luminaNavbarContent');
    if (collapseEl && collapseEl.classList.contains('show')) {
      const toggler = document.querySelector('[data-bs-target="#luminaNavbarContent"]');
      if (toggler) toggler.click();
    }
  };

  return (
    <header>
      <nav
        className={`navbar navbar-expand-lg fixed-top lumina-navbar ${scrolled ? 'scrolled' : ''}`}
        aria-label="Primary navigation"
      >
        <div className="container">
          <a
            className="navbar-brand d-flex align-items-center text-decoration-none"
            href="#home"
            id="nav-brand-logo"
          >
            <img
              className="brand-logo"
              src={luminaLogo}
              alt={`${BUSINESS.name} logo`}
            />
            <span className="brand-copy">
              <span className="brand-name d-block">{BUSINESS.name}</span>
              <span className="brand-subtitle">{BUSINESS.tagline}</span>
            </span>
          </a>

          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#luminaNavbarContent"
            aria-controls="luminaNavbarContent"
            aria-expanded="false"
            aria-label="Toggle navigation menu"
            id="nav-mobile-toggle"
          >
            <i className="bi bi-list fs-2 text-deep"></i>
          </button>

          <div className="collapse navbar-collapse" id="luminaNavbarContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 text-center text-lg-start pt-3 pt-lg-0">
              {NAV_LINKS.map((item) => (
                <li className="nav-item" key={item.href}>
                  <a
                    className="nav-link"
                    href={item.href}
                    id={`nav-link-${item.label.toLowerCase()}`}
                    onClick={handleNavClick}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="d-flex justify-content-center pb-2 pb-lg-0">
              <a
                href="#booking"
                className="btn btn-lumina-primary d-inline-flex align-items-center gap-2"
                id="nav-book-btn"
                onClick={handleNavClick}
              >
                <i className="bi bi-calendar2-check"></i>
                <span>Book Appointment</span>
                {selectedCount > 0 && (
                  <span
                    className="badge rounded-pill"
                    style={{ backgroundColor: '#D4AF37', color: '#351254' }}
                  >
                    {selectedCount}
                  </span>
                )}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
