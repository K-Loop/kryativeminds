import { useRef } from 'react';
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
  FaHeart,
} from 'react-icons/fa6';
import logoDark from '../assets/logo/logo-dark.webp';
import { SERVICES } from '../data/services';
import { useGsapContext } from '../hooks/useAnimations';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onNavigate, onSelectService, onOpenEnquiry }) {
  const footerRef = useRef(null);

  useGsapContext(footerRef, (gsap) => {
    gsap.from('.footer-col', {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'top 90%',
        once: true,
      },
    });
  });

  const socialItems = [
    {
      name: 'Instagram',
      icon: FaInstagram,
      onClick: () => onOpenEnquiry('Instagram Enquiry'),
    },
    {
      name: 'Facebook',
      icon: FaFacebookF,
      onClick: () => onOpenEnquiry('Facebook Enquiry'),
    },
    {
      name: 'YouTube',
      icon: FaYoutube,
      onClick: () => onNavigate('#gallery'),
    },
    {
      name: 'WhatsApp',
      icon: FaWhatsapp,
      onClick: () => onOpenEnquiry('WhatsApp Enquiry'),
    },
  ];

  return (
    <footer ref={footerRef} className="bg-brand-charcoal text-white pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="footer-col lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#home');
              }}
              className="inline-block focus:outline-none"
            >
              <img
                src={logoDark}
                alt="Kriyative Mindz — Creating Everlasting Memories"
                className="h-14 w-auto object-contain"
              />
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              Creating Everlasting Memories — 13+ years of luxury weddings, themed birthdays, and
              bespoke corporate experiences.
            </p>
            <p className="font-script text-2xl text-brand-gold">
              Creating Everlasting Memories
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                    className="text-sm text-white/75 hover:text-brand-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer-col lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-sm text-white/75 hover:text-brand-gold transition-colors text-left"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="footer-col lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-gold">
              Connect With Us
            </h3>
            <p className="text-sm text-white/70 leading-relaxed">
              Reach out for personalized event planning, bespoke décor concepts, and date
              availability.
            </p>

            <button
              type="button"
              onClick={() => onOpenEnquiry()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-gold text-white text-xs font-semibold shadow-glow hover:scale-[1.02] transition-transform"
            >
              <span>Request Consultation</span>
            </button>

            <div>
              <p className="text-xs uppercase tracking-wider text-white/50 mb-2.5">
                Follow Us
              </p>
              <div className="flex items-center gap-3">
                {socialItems.map((social) => {
                  const IconComp = social.icon;
                  return (
                    <button
                      key={social.name}
                      type="button"
                      onClick={social.onClick}
                      aria-label={social.name}
                      className="w-9 h-9 rounded-full bg-white/10 hover:bg-brand-orange text-white/85 hover:text-white flex items-center justify-center transition-colors"
                    >
                      <IconComp className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/55">
          <p>&copy; 2026 Kriyative Mindz. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5">
            <span>Crafting Dreams. Creating Memories.</span>
            <FaHeart className="w-3 h-3 text-brand-orange" />
          </p>
        </div>
      </div>
    </footer>
  );
}
