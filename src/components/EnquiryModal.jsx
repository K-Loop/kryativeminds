import { useEffect, useState } from 'react';
import { HiOutlineX, HiCheckCircle } from 'react-icons/hi';
import { FaWhatsapp, FaCalendarCheck } from 'react-icons/fa';
import { SERVICES } from '../data/services';

const INITIAL_FORM = {
  name: '',
  phone: '',
  eventType: 'Weddings',
  eventDate: '',
  location: '',
  message: '',
};

export default function EnquiryModal({ isOpen, initialData, onClose }) {
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    eventType: initialData?.eventType || 'Weddings',
    message: initialData?.prefillNote || '',
  }));
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!/^\+?\d{8,15}$/.test(cleanPhone)) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!form.eventType) {
      next.eventType = 'Please select an event type.';
    }
    if (!form.eventDate) {
      next.eventDate = 'Please choose an approximate event date.';
    }
    if (!form.location.trim()) {
      next.location = 'Please enter the event city or venue.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const buildWhatsAppSummaryUrl = () => {
    const text = [
      'Hello Kriyative Mindz! I would like to plan an event:',
      `• Name: ${form.name || 'Guest'}`,
      `• Phone: ${form.phone || 'Provided in chat'}`,
      `• Event Type: ${form.eventType}`,
      `• Event Date: ${form.eventDate || 'Flexible'}`,
      `• Location: ${form.location || 'To be discussed'}`,
      form.message ? `• Notes: ${form.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    return `https://wa.me/?text=${encodeURIComponent(text)}`;
  };

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="relative w-full max-w-xl bg-[#FFF9F1] border border-[#F59A00]/25 rounded-3xl shadow-2xl p-6 sm:p-8 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry form"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#F8EBDD] text-[#24201D] hover:bg-[#F59A00] hover:text-white transition-colors flex items-center justify-center"
        >
          <HiOutlineX className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-6">
            <HiCheckCircle className="w-16 h-16 text-[#F59A00] mx-auto mb-4" />
            <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#24201D] mb-2">
              Thank You, {form.name}!
            </h3>
            <p className="text-sm text-[#24201D]/75 max-w-md mx-auto mb-6 leading-relaxed">
              Your {form.eventType.toLowerCase()} enquiry for{' '}
              <strong className="text-[#24201D]">{form.location}</strong> has been prepared.
              You can also share this brief directly on WhatsApp for an instant conversation.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildWhatsAppSummaryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-semibold text-sm shadow-md hover:opacity-95 transition-opacity"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-full bg-[#F8EBDD] text-[#24201D] font-semibold text-sm hover:bg-[#F59A00]/20 transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#F59A00] mb-1">
                <FaCalendarCheck className="w-3.5 h-3.5" />
                <span>EVENT CONSULTATION</span>
              </span>
              <h3
                id="enquiry-modal-title"
                className="font-serif text-2xl sm:text-3xl font-semibold text-[#24201D]"
              >
                Plan Your Dream Event
              </h3>
              <p className="text-xs sm:text-sm text-[#24201D]/70 mt-1">
                Share a few details and our creative team will craft a tailored concept for you.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#24201D] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#24201D]/15 text-sm text-[#24201D] focus:outline-none focus:border-[#F59A00]"
                  />
                  {errors.name && (
                    <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#24201D] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={handleChange('phone')}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#24201D]/15 text-sm text-[#24201D] focus:outline-none focus:border-[#F59A00]"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#24201D] mb-1">
                    Event Type *
                  </label>
                  <select
                    value={form.eventType}
                    onChange={handleChange('eventType')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#24201D]/15 text-sm text-[#24201D] focus:outline-none focus:border-[#F59A00]"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                  {errors.eventType && (
                    <p className="text-xs text-red-600 mt-1">{errors.eventType}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#24201D] mb-1">
                    Event Date *
                  </label>
                  <input
                    type="date"
                    value={form.eventDate}
                    onChange={handleChange('eventDate')}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#24201D]/15 text-sm text-[#24201D] focus:outline-none focus:border-[#F59A00]"
                  />
                  {errors.eventDate && (
                    <p className="text-xs text-red-600 mt-1">{errors.eventDate}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#24201D] mb-1">
                  Event Location / City *
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={handleChange('location')}
                  placeholder="City or venue name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#24201D]/15 text-sm text-[#24201D] focus:outline-none focus:border-[#F59A00]"
                />
                {errors.location && (
                  <p className="text-xs text-red-600 mt-1">{errors.location}</p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#24201D] mb-1">
                  Vision &amp; Notes
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell us about your theme, guest count, or special ideas..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#24201D]/15 text-sm text-[#24201D] focus:outline-none focus:border-[#F59A00] resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-3 px-6 rounded-full bg-gradient-to-r from-[#F59A00] to-[#FBBF24] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all disabled:opacity-60"
                >
                  {submitting ? 'Preparing Enquiry...' : 'Submit Event Enquiry'}
                </button>
                <a
                  href={buildWhatsAppSummaryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#F8EBDD] text-[#24201D] hover:bg-[#25D366] hover:text-white font-semibold text-sm transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

