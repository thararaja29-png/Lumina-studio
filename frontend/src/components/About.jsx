import aboutStudioImg from '../assets/images/about-studio.jpg';
import { BUSINESS, HIGHLIGHTS } from '../data/business';

export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="about-image-frame">
              <img
                src={aboutStudioImg}
                alt="Clean styling station with lavender towels and gold grooming tray at Lumina Studio"
                loading="lazy"
              />
              <div className="about-badge-card">
                <span className="about-badge-icon">
                  <i className="bi bi-geo-alt-fill"></i>
                </span>
                <div>
                  <div className="fw-bold text-deep" style={{ fontSize: '0.95rem' }}>
                    {BUSINESS.name}
                  </div>
                  <div className="text-muted-lumina" style={{ fontSize: '0.82rem' }}>
                    Rangarajapuram, Corporation Colony, Kodambakkam
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="section-eyebrow">About Our Studio</div>
            <h2 className="section-title">
              Where Everyday Grooming Feels Calm, Personal &amp; Elevated
            </h2>
            <p className="text-muted-lumina mb-4" style={{ fontSize: '1.02rem' }}>
              Designed for Chennai families, professionals, brides, and grooms alike,{' '}
              <strong className="text-deep">{BUSINESS.name}</strong> blends modern hair
              and skin expertise with warm, unhurried hospitality. Whether you are visiting
              for a quick trim, a restorative hair spa, or full bridal styling, we focus
              on honest consultations and spotless comfort.
            </p>
            <p className="text-muted-lumina mb-4" style={{ fontSize: '0.97rem' }}>
              Every treatment quote is tailored to your hair length, skin type, and
              requirements — simply select your services below and confirm pricing on
              enquiry via WhatsApp.
            </p>

            <div className="row g-3 mt-1">
              {HIGHLIGHTS.map((item) => (
                <div className="col-sm-6" key={item.title}>
                  <div className="highlight-card">
                    <div className="highlight-icon">
                      <i className={`bi ${item.icon}`}></i>
                    </div>
                    <h3 className="h6 fw-bold text-deep mb-1 font-sans" style={{ fontFamily: 'var(--font-body)' }}>
                      {item.title}
                    </h3>
                    <p className="text-muted-lumina mb-0" style={{ fontSize: '0.88rem' }}>
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
