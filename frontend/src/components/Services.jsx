import { useState } from 'react';
import { SERVICE_CATEGORIES } from '../data/services';

export default function Services({ selectedServiceIds, onToggleService }) {
  const [activeTab, setActiveTab] = useState('men');

  const currentCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeTab) || SERVICE_CATEGORIES[0];

  return (
    <section id="services" className="section-padding bg-lavender-light">
      <div className="container">
        <div className="row align-items-end g-3 mb-4">
          <div className="col-lg-7">
            <div className="section-eyebrow">Our Menu</div>
            <h2 className="section-title mb-2">Signature Salon Services</h2>
            <p className="section-lead mb-0">
              Browse tailored services for Men, Women, and Unisex care. Click any
              service to add it directly to your booking list.
            </p>
          </div>
          <div className="col-lg-5 text-lg-end">
            <div className="service-tabs" role="tablist" aria-label="Service categories">
              {SERVICE_CATEGORIES.map((category) => {
                const isActive = category.id === activeTab;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    id={`services-tab-${category.id}`}
                    aria-selected={isActive}
                    aria-controls={`services-panel-${category.id}`}
                    className={`service-tab-btn ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveTab(category.id)}
                  >
                    <i className={`bi ${category.icon}`}></i>
                    <span>{category.label}</span>
                    <span className="service-tab-count">{category.services.length}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <p className="text-muted-lumina mb-4" style={{ fontSize: '0.95rem' }}>
          <strong className="text-deep">{currentCategory.label} Services:</strong>{' '}
          {currentCategory.subtitle}
        </p>

        <div
          id={`services-panel-${currentCategory.id}`}
          role="tabpanel"
          aria-labelledby={`services-tab-${currentCategory.id}`}
          className="row g-3 g-md-4"
        >
          {currentCategory.services.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);
            return (
              <div className="col-12 col-sm-6 col-lg-4 col-xl-3" key={service.id}>
                <div
                  role="button"
                  tabIndex={0}
                  id={`service-card-${service.id}`}
                  aria-pressed={isSelected}
                  className={`service-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => onToggleService(service.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onToggleService(service.id);
                    }
                  }}
                >
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <span className="service-icon-wrap" aria-hidden="true">
                      <i className={`bi ${service.icon}`}></i>
                    </span>
                    <div>
                      <div className="service-name">{service.name}</div>
                      <div className="service-price-note">Price on enquiry</div>
                    </div>
                  </div>

                  <div className="d-flex align-items-center justify-content-between pt-2 border-top" style={{ borderColor: '#EFE4FA' }}>
                    <span className="text-muted-lumina" style={{ fontSize: '0.78rem' }}>
                      {service.category}
                    </span>
                    <span className="service-select-pill">
                      <i className={`bi ${isSelected ? 'bi-check2' : 'bi-plus'}`}></i>
                      {isSelected ? 'Selected' : 'Add'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {selectedServiceIds.length > 0 && (
          <div className="selected-tray mt-4 d-flex flex-wrap align-items-center justify-content-between gap-3 fade-in-up">
            <div className="d-flex align-items-center gap-3">
              <span
                className="d-inline-flex align-items-center justify-content-center rounded-circle fw-bold"
                style={{
                  width: 38,
                  height: 38,
                  backgroundColor: '#D4AF37',
                  color: '#351254',
                }}
              >
                {selectedServiceIds.length}
              </span>
              <div>
                <div className="fw-bold">
                  {selectedServiceIds.length}{' '}
                  {selectedServiceIds.length === 1 ? 'service' : 'services'} added to your booking
                </div>
                <div style={{ fontSize: '0.84rem', color: 'rgba(255,255,255,0.8)' }}>
                  Review your selection and pick a date &amp; time below.
                </div>
              </div>
            </div>
            <a
              href="#booking"
              className="btn btn-lumina-gold btn-sm px-4 py-2"
              id="services-proceed-to-booking-btn"
            >
              Continue to Booking <i className="bi bi-arrow-right ms-1"></i>
            </a>
          </div>
        )}

        <div className="text-center mt-4 pt-2">
          <span className="text-muted-lumina" style={{ fontSize: '0.86rem' }}>
            <i className="bi bi-info-circle me-1 text-violet"></i>
            All services are <strong className="text-deep">Price on enquiry</strong> — exact quotes depend on hair length, skin needs, and chosen package.
          </span>
        </div>
      </div>
    </section>
  );
}
