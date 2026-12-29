import { buildGeneralWhatsAppUrl } from '../utils/whatsapp';

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp"
      id="floating-whatsapp-btn"
      aria-label="Chat with Lumina Studio on WhatsApp"
      title="Chat on WhatsApp"
    >
      <i className="bi bi-whatsapp" aria-hidden="true"></i>
      <span className="floating-whatsapp-label">WhatsApp Us</span>
    </a>
  );
}
