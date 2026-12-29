import { BUSINESS } from '../data/business';

/**
 * Formats appointment details into a clean, readable WhatsApp message URL.
 * Used directly by the "Send on WhatsApp" button and booking confirmation flow.
 */
export function buildWhatsAppBookingUrl(booking) {
  const {
    name = '',
    mobile = '',
    gender = '',
    date = '',
    time = '',
    services = [],
    notes = '',
  } = booking;

  const formattedDate = formatDisplayDate(date);
  const serviceLines =
    services.length > 0
      ? services.map((s) => `  • ${s}`).join('\n')
      : '  • Not specified';

  const lines = [
    `Hello ${BUSINESS.name}, I would like to book an appointment.`,
    '',
    `*Name:* ${name.trim()}`,
    `*Mobile:* +91 ${mobile.trim()}`,
    `*Gender:* ${gender}`,
    `*Preferred Date:* ${formattedDate}`,
    `*Preferred Time:* ${time}`,
    `*Selected Services:*`,
    serviceLines,
  ];

  if (notes && notes.trim()) {
    lines.push(`*Notes:* ${notes.trim()}`);
  }

  lines.push('', 'Please confirm availability and share pricing details. Thank you!');

  const encodedMessage = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodedMessage}`;
}

export function buildGeneralWhatsAppUrl() {
  const text = encodeURIComponent(
    `Hello ${BUSINESS.name}! I would like to enquire about your services and appointment availability.`,
  );
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export function formatDisplayDate(isoDate) {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  const dateObj = new Date(Number(year), Number(month) - 1, Number(day));
  if (Number.isNaN(dateObj.getTime())) return isoDate;
  return dateObj.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
