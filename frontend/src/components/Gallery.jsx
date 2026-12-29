import { useState, useEffect } from 'react';
import { GALLERY_FILTERS, GALLERY_ITEMS } from '../data/gallery';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [activePhoto, setActivePhoto] = useState(null);

  const visibleItems =
    activeFilter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActivePhoto(null);
    };
    if (activePhoto) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activePhoto]);

  return (
    <section id="gallery" className="section-padding bg-white">
      <div className="container">
        <div className="row align-items-end g-3 mb-4">
          <div className="col-lg-6">
            <div className="section-eyebrow">Lookbook &amp; Spaces</div>
            <h2 className="section-title mb-2">Studio Gallery</h2>
            <p className="section-lead mb-0">
              A glimpse of our signature hair, grooming, bridal, and spa experiences.
            </p>
          </div>
          <div className="col-lg-6 text-lg-end">
            <div className="d-flex flex-wrap gap-2 justify-content-lg-end">
              {GALLERY_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  id={`gallery-filter-${filter.toLowerCase()}`}
                  className={`gallery-filter-btn ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="row g-3 g-md-4">
          {visibleItems.map((item) => (
            <div className="col-12 col-sm-6 col-lg-4" key={item.id}>
              <button
                type="button"
                id={`gallery-item-${item.id}`}
                className="gallery-card"
                onClick={() => setActivePhoto(item)}
                aria-label={`View ${item.title}`}
              >
                <img src={item.image} alt={item.alt} />
                <div className="gallery-caption-overlay">
                  <span className="gallery-tag">{item.category}</span>
                  <div className="font-display fw-semibold fs-5">{item.title}</div>
                  <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.84)' }}>
                    {item.caption}
                  </div>
                </div>
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-lumina mt-4 mb-0" style={{ fontSize: '0.82rem' }}>
          <i className="bi bi-camera me-1"></i>
          Sample showcase images shown as placeholders — easily replaceable with your own Lumina Studio photographs in{' '}
          <code>public/images/</code>.
        </p>
      </div>

      {activePhoto && (
        <div
          className="gallery-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="gallery-lightbox-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="position-relative">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt}
                className="w-100"
                style={{ maxHeight: '62vh', objectFit: 'cover', display: 'block' }}
              />
              <button
                type="button"
                className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3 shadow-sm"
                aria-label="Close preview"
                id="gallery-lightbox-close-btn"
                onClick={() => setActivePhoto(null)}
                style={{ width: 40, height: 40, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
            <div className="p-4">
              <div className="gallery-tag text-violet">{activePhoto.category}</div>
              <h3 id="lightbox-title" className="h4 text-deep mb-2">
                {activePhoto.title}
              </h3>
              <p className="text-muted-lumina mb-0">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
