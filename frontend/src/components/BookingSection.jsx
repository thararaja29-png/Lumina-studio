import { useMemo, useState } from 'react';
import { BUSINESS, TIME_SLOTS } from '../data/business';
import { ALL_SERVICES, SERVICE_CATEGORIES, formatServiceLabel } from '../data/services';
import { buildWhatsAppBookingUrl, formatDisplayDate } from '../utils/whatsapp';

const getTodayIso = () => {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
};

const INITIAL_FORM = {
  name: '',
  mobile: '',
  gender: 'Female',
  date: '',
  time: '',
  notes: '',
};

export default function BookingSection({
  selectedServiceIds,
  onToggleService,
  onClearServices,
}) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [pickerTab, setPickerTab] = useState('men');
  const [errors, setErrors] = useState({});
  const [submittedBooking, setSubmittedBooking] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const todayIso = useMemo(() => getTodayIso(), []);

  const selectedServiceObjects = useMemo(
    () => ALL_SERVICES.filter((srv) => selectedServiceIds.includes(srv.id)),
    [selectedServiceIds],
  );

  const activePickerCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === pickerTab) || SERVICE_CATEGORIES[0];

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleMobileChange = (value) => {
    const digitsOnly = value.replace(/\D/g, '').slice(0, 10);
    handleFieldChange('mobile', digitsOnly);
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      if (!/^\d{10}$/.test(form.mobile)) {
        nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
      } else {
        nextErrors.mobile = 'Indian mobile numbers should start with 6, 7, 8, or 9.';
      }
    }

    if (!form.gender) {
      nextErrors.gender = 'Please select your gender.';
    }

    if (!form.date) {
      nextErrors.date = 'Please pick your preferred appointment date.';
    } else if (form.date < todayIso) {
      nextErrors.date = 'Please choose today or a future date.';
    }

    if (!form.time) {
      nextErrors.time = 'Please choose your preferred time slot.';
    }

    if (selectedServiceIds.length === 0) {
      nextErrors.services = 'Please select at least one service to book.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const serviceLabels = selectedServiceObjects.map(formatServiceLabel);
    const bookingPayload = {
      name: form.name.trim(),
      mobile: form.mobile,
      gender: form.gender,
      date: form.date,
      time: form.time,
      services: serviceLabels,
      notes: form.notes.trim(),
    };

    setIsSubmitting(true);
    setApiError('');

    try {
      const apiBaseUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${apiBaseUrl}/api/bookings/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingPayload),
      });

      if (!response.ok) {
        const responseData = await response.json().catch(() => null);
        const firstError = responseData
          ? Object.values(responseData).flat().find((message) => typeof message === 'string')
          : null;
        throw new Error(firstError || 'Unable to save your booking. Please try again.');
      }

      const whatsappUrl = buildWhatsAppBookingUrl(bookingPayload);
      setSubmittedBooking({ ...bookingPayload, whatsappUrl });
    } catch (error) {
      setApiError(error.message || 'Unable to connect to the booking server.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBookAnother = () => {
    setSubmittedBooking(null);
    setForm(INITIAL_FORM);
    setErrors({});
    setApiError('');
    onClearServices();
  };

  return (
    <section id="booking" className="section-padding bg-lavender-light">
      <div className="container">
        <div className="text-center mb-5">
          <div className="section-eyebrow">Reserve Your Visit</div>
          <h2 className="section-title">Book an Appointment</h2>
          <p className="section-lead mx-auto mb-0">
            Select one or more services, choose your preferred date and time, and
            we will prepare your booking confirmation on WhatsApp.
          </p>
        </div>

        <div className="booking-card">
          <div className="row g-0">
            {/* Left Info Sidebar */}
            <div className="col-lg-4 booking-sidebar d-flex flex-column justify-content-between">
              <div>
                <h3 className="h4 text-white mb-2">How Booking Works</h3>
                <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.92rem' }} className="mb-4">
                  No account or password needed. Book in under a minute.
                </p>

                <div className="booking-step-item">
                  <span className="booking-step-num">1</span>
                  <div>
                    <div className="fw-semibold text-white">Choose Services</div>
                    <div style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.84rem' }}>
                      Pick multiple services across Men, Women, and Unisex tabs.
                    </div>
                  </div>
                </div>

                <div className="booking-step-item">
                  <span className="booking-step-num">2</span>
                  <div>
                    <div className="fw-semibold text-white">Share Date &amp; Contact</div>
                    <div style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.84rem' }}>
                      Enter your name, 10-digit mobile number, and ideal time slot.
                    </div>
                  </div>
                </div>

                <div className="booking-step-item mb-0">
                  <span className="booking-step-num">3</span>
                  <div>
                    <div className="fw-semibold text-white">Confirm on WhatsApp</div>
                    <div style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.84rem' }}>
                      Our team confirms your slot and shares pricing on enquiry.
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-top" style={{ borderColor: 'rgba(255,255,255,0.18)' }}>
                <div className="small text-uppercase fw-bold mb-2" style={{ color: '#D4AF37', letterSpacing: '0.12em' }}>
                  Need quick help?
                </div>
                <div className="d-flex align-items-center gap-2 text-white mb-1">
                  <i className="bi bi-whatsapp text-gold"></i>
                  <span className="fw-semibold">{BUSINESS.phoneDisplay}</span>
                </div>
                <div style={{ color: 'rgba(255,255,255,0.74)', fontSize: '0.84rem' }}>
                  <i className="bi bi-geo-alt me-1 text-gold"></i>
                  {BUSINESS.addressShort}
                </div>
              </div>
            </div>

            {/* Right Booking Form / Confirmation */}
            <div className="col-lg-8 booking-form-wrap">
              {submittedBooking ? (
                <div className="confirmation-panel fade-in-up" id="booking-confirmation-card">
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <span
                      className="rounded-circle d-inline-flex align-items-center justify-content-center"
                      style={{
                        width: 48,
                        height: 48,
                        backgroundColor: '#4B1D73',
                        color: '#D4AF37',
                        fontSize: '1.35rem',
                        flexShrink: 0,
                      }}
                    >
                      <i className="bi bi-check2-circle"></i>
                    </span>
                    <div>
                      <h3 className="h4 text-deep mb-0">Appointment Request Ready</h3>
                      <p className="text-muted-lumina mb-0" style={{ fontSize: '0.86rem' }}>
                        Phase 1 UI preview — database saving will be connected in Phase 2 &amp; 3.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white rounded-4 p-3 p-md-4 border mb-4" style={{ borderColor: '#E5D7F5' }}>
                    <div className="row g-3" style={{ fontSize: '0.92rem' }}>
                      <div className="col-sm-6">
                        <div className="text-muted-lumina small">Name</div>
                        <div className="fw-semibold text-deep">{submittedBooking.name}</div>
                      </div>
                      <div className="col-sm-6">
                        <div className="text-muted-lumina small">Mobile</div>
                        <div className="fw-semibold text-deep">+91 {submittedBooking.mobile}</div>
                      </div>
                      <div className="col-sm-4">
                        <div className="text-muted-lumina small">Gender</div>
                        <div className="fw-semibold">{submittedBooking.gender}</div>
                      </div>
                      <div className="col-sm-4">
                        <div className="text-muted-lumina small">Date</div>
                        <div className="fw-semibold">{formatDisplayDate(submittedBooking.date)}</div>
                      </div>
                      <div className="col-sm-4">
                        <div className="text-muted-lumina small">Time</div>
                        <div className="fw-semibold">{submittedBooking.time}</div>
                      </div>
                      <div className="col-12">
                        <div className="text-muted-lumina small mb-1">Selected Services</div>
                        <div className="d-flex flex-wrap gap-2">
                          {submittedBooking.services.map((srv) => (
                            <span key={srv} className="selected-service-tag">
                              {srv}
                            </span>
                          ))}
                        </div>
                      </div>
                      {submittedBooking.notes && (
                        <div className="col-12">
                          <div className="text-muted-lumina small">Notes</div>
                          <div>{submittedBooking.notes}</div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="d-flex flex-wrap gap-3">
                    <a
                      href={submittedBooking.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp d-inline-flex align-items-center gap-2"
                      id="booking-send-whatsapp-btn"
                    >
                      <i className="bi bi-whatsapp"></i>
                      <span>Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      className="btn btn-lumina-outline"
                      id="booking-edit-or-new-btn"
                      onClick={handleBookAnother}
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate id="lumina-booking-form">
                  {/* Multi-service picker */}
                  <div className="mb-4">
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                      <label className="form-label-lumina mb-0">
                        Select Services <span className="text-danger">*</span>
                      </label>
                      {selectedServiceObjects.length > 0 && (
                        <button
                          type="button"
                          className="btn btn-link btn-sm text-decoration-none p-0 text-violet fw-semibold"
                          onClick={onClearServices}
                          id="booking-clear-services-btn"
                        >
                          Clear all ({selectedServiceObjects.length})
                        </button>
                      )}
                    </div>

                    <div className="d-flex flex-wrap gap-2 mb-2">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          id={`picker-tab-${cat.id}`}
                          className={`picker-tab-btn ${pickerTab === cat.id ? 'active' : ''}`}
                          onClick={() => setPickerTab(cat.id)}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    <div
                      className={`p-3 rounded-4 border bg-white ${errors.services ? 'border-danger' : ''}`}
                      style={!errors.services ? { borderColor: '#E5D7F5' } : undefined}
                    >
                      <div className="d-flex flex-wrap gap-2">
                        {activePickerCategory.services.map((service) => {
                          const isSelected = selectedServiceIds.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              id={`picker-chip-${service.id}`}
                              aria-pressed={isSelected}
                              className={`picker-service-chip ${isSelected ? 'selected' : ''}`}
                              onClick={() => {
                                onToggleService(service.id);
                                if (errors.services) {
                                  setErrors((prev) => {
                                    const next = { ...prev };
                                    delete next.services;
                                    return next;
                                  });
                                }
                              }}
                            >
                              <i className={`bi ${isSelected ? 'bi-check2' : 'bi-plus'}`}></i>
                              <span>{service.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {errors.services && (
                      <div className="text-danger small mt-1">{errors.services}</div>
                    )}

                    {selectedServiceObjects.length > 0 && (
                      <div className="mt-2 d-flex flex-wrap gap-2 align-items-center">
                        <span className="small text-muted-lumina fw-semibold">Selected:</span>
                        {selectedServiceObjects.map((srv) => (
                          <span className="selected-service-tag" key={srv.id}>
                            <span>{formatServiceLabel(srv)}</span>
                            <button
                              type="button"
                              aria-label={`Remove ${srv.name}`}
                              onClick={() => onToggleService(srv.id)}
                            >
                              <i className="bi bi-x"></i>
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Customer details */}
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="booking-name" className="form-label-lumina">
                        Full Name <span className="text-danger">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        className={`form-control form-control-lumina ${errors.name ? 'is-invalid' : ''}`}
                        placeholder="e.g. Priya Sundaram"
                        value={form.name}
                        onChange={(e) => handleFieldChange('name', e.target.value)}
                        autoComplete="name"
                      />
                      {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                    </div>

                    <div className="col-md-6">
                      <label htmlFor="booking-mobile" className="form-label-lumina">
                        Mobile Number (10 digits) <span className="text-danger">*</span>
                      </label>
                      <div className="input-group">
                        <span
                          className="input-group-text bg-lavender text-deep fw-semibold"
                          style={{ borderColor: '#E5D7F5', borderRadius: '12px 0 0 12px' }}
                        >
                          +91
                        </span>
                        <input
                          id="booking-mobile"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          className={`form-control form-control-lumina ${errors.mobile ? 'is-invalid' : ''}`}
                          style={{ borderRadius: '0 12px 12px 0' }}
                          placeholder="9876543210"
                          value={form.mobile}
                          onChange={(e) => handleMobileChange(e.target.value)}
                          autoComplete="tel-national"
                        />
                        {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
                      </div>
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="booking-gender" className="form-label-lumina">
                        Gender <span className="text-danger">*</span>
                      </label>
                      <select
                        id="booking-gender"
                        className={`form-select form-select-lumina ${errors.gender ? 'is-invalid' : ''}`}
                        value={form.gender}
                        onChange={(e) => handleFieldChange('gender', e.target.value)}
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                      {errors.gender && <div className="invalid-feedback">{errors.gender}</div>}
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="booking-date" className="form-label-lumina">
                        Preferred Date <span className="text-danger">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        className={`form-control form-control-lumina ${errors.date ? 'is-invalid' : ''}`}
                        value={form.date}
                        onChange={(e) => handleFieldChange('date', e.target.value)}
                      />
                      {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                    </div>

                    <div className="col-md-4">
                      <label htmlFor="booking-time" className="form-label-lumina">
                        Preferred Time <span className="text-danger">*</span>
                      </label>
                      <select
                        id="booking-time"
                        className={`form-select form-select-lumina ${errors.time ? 'is-invalid' : ''}`}
                        value={form.time}
                        onChange={(e) => handleFieldChange('time', e.target.value)}
                      >
                        <option value="">Select slot</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && <div className="invalid-feedback">{errors.time}</div>}
                    </div>

                    <div className="col-12">
                      <label htmlFor="booking-notes" className="form-label-lumina">
                        Notes (optional)
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={3}
                        className="form-control form-control-lumina"
                        placeholder="Any hair concerns, preferred stylist, or special occasion details..."
                        value={form.notes}
                        onChange={(e) => handleFieldChange('notes', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mt-4 pt-2">
                    <div className="text-muted-lumina" style={{ fontSize: '0.82rem' }}>
                      <i className="bi bi-lock-fill text-violet me-1"></i>
                      Your details are used only to confirm your appointment.
                    </div>
                    <button
                      type="submit"
                      className="btn btn-lumina-primary d-inline-flex align-items-center gap-2 px-4"
                      id="booking-submit-btn"
                      disabled={isSubmitting}
                    >
                      <i className={isSubmitting ? 'bi bi-hourglass-split' : 'bi bi-whatsapp'}></i>
                      <span>{isSubmitting ? 'Saving Booking...' : 'Book & Send on WhatsApp'}</span>
                    </button>
                  </div>
                  {apiError && (
                    <div className="alert alert-danger mt-3 mb-0" role="alert">
                      {apiError}
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
