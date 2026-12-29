import { BUSINESS } from '../data/business';
import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-white">
      <div className="container">
        <div className="mb-5">
          <div className="section-eyebrow">Visit Us</div>
          <h2 className="section-title mb-2">Contact &amp; Location</h2>
          <p className="section-lead mb-0">
            Find us easily in Corporation Colony, Kodambakkam — reach out on WhatsApp
            for quick enquiries or directions.
          </p>
        </div>

        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="contact-info-card d-flex flex-column justify-content-between gap-4">
              <div className="d-flex flex-column gap-4">
                <div className="d-flex gap-3">
                  <span className="contact-icon-circle">
                    <i className="bi bi-geo-alt-fill"></i>
                  </span>
                  <div>
                    <h3 className="h6 fw-bold text-deep mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                      Studio Address
                    </h3>
                    <p className="text-muted-lumina mb-2" style={{ fontSize: '0.93rem' }}>
                      {BUSINESS.addressFull}
                    </p>
                    <a
                      href={BUSINESS.mapDirectionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-violet fw-semibold text-decoration-none small"
                      id="contact-directions-link"
                    >
                      Get directions <i className="bi bi-box-arrow-up-right ms-1"></i>
                    </a>
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <span className="contact-icon-circle">
                    <i className="bi bi-whatsapp"></i>
                  </span>
                  <div>
                    <h3 className="h6 fw-bold text-deep mb-1" style={{ fontFamily: 'var(--font-body)' }}>
                      WhatsApp &amp; Bookings
                    </h3>
                    <p className="text-muted-lumina mb-2" style={{ fontSize: '0.93rem' }}>
                      {BUSINESS.phoneDisplay}
                    </p>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm px-3 py-2 d-inline-flex align-items-center gap-2"
                      id="contact-whatsapp-btn"
                    >
                      <i className="bi bi-whatsapp"></i>
                      <span>Chat on WhatsApp</span>
                    </a>
                  </div>
                </div>

                <div className="d-flex gap-3">
                  <span className="contact-icon-circle">
                    <i className="bi bi-clock-fill"></i>
                  </span>
                  <div className="w-100">
                    <h3 className="h6 fw-bold text-deep mb-2" style={{ fontFamily: 'var(--font-body)' }}>
                      Opening Hours
                    </h3>
                    {BUSINESS.hours.map((entry) => (
                      <div
                        key={entry.days}
                        className="d-flex justify-content-between gap-2 text-muted-lumina mb-1"
                        style={{ fontSize: '0.9rem' }}
                      >
                        <span>{entry.days}</span>
                        <span className="fw-semibold text-deep">{entry.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="p-3 rounded-3"
                style={{ backgroundColor: '#FAF5FF', border: '1px solid #E5D7F5', fontSize: '0.84rem' }}
              >
                <i className="bi bi-stars text-gold me-2"></i>
                Walk-ins are welcome based on slot availability. Advance booking is
                recommended for bridal makeup and weekend slots.
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="map-frame-wrap">
              <iframe
                title="Lumina Studio location on Google Maps"
                src={BUSINESS.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
