import { useEffect } from 'react';
import { HiOutlineX, HiCheckCircle, HiArrowRight } from 'react-icons/hi';

export default function ServiceModal({ service, onClose, onPlanEvent, onViewGallery }) {
  useEffect(() => {
    if (!service) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-[72] bg-[#171717]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-[#FFF9F1] border border-[#F59A00]/20 rounded-3xl overflow-hidden shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#171717]/70 text-white hover:bg-[#F59A00] transition-colors flex items-center justify-center"
        >
          <HiOutlineX className="w-5 h-5" />
        </button>

        <div className="h-56 sm:h-72 w-full overflow-hidden bg-[#F8EBDD]">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover object-center"
          />
        </div>

        <div className="p-6 sm:p-8">
          <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#F59A00] mb-1">
            KRIYATIVE MINDZ SPECIALTY
          </span>
          <h3
            id="service-modal-title"
            className="font-serif text-2xl sm:text-3xl font-semibold text-[#24201D] mb-3"
          >
            {service.title}
          </h3>
          <p className="text-sm sm:text-base text-[#24201D]/80 leading-relaxed mb-5">
            {service.description}
          </p>

          <ul className="space-y-2.5 mb-7">
            {service.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[#24201D]">
                <HiCheckCircle className="w-5 h-5 text-[#F59A00] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onPlanEvent({ eventType: service.title });
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#F59A00] to-[#FBBF24] text-white font-semibold text-sm shadow-md hover:shadow-lg transition-all"
            >
              <span>Plan This Event</span>
              <HiArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                onViewGallery(service.categoryFilter);
              }}
              className="px-6 py-3 rounded-full bg-[#F8EBDD] text-[#24201D] font-semibold text-sm hover:bg-[#F59A00]/20 transition-colors"
            >
              View in Gallery
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

