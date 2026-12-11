import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  HiOutlineMenuAlt3,
  HiOutlineX,
  HiArrowRight,
  HiChevronDown,
} from 'react-icons/hi';
import { FaCalendarAlt } from 'react-icons/fa';
import logoImg from '../assets/logo/kriyative-mindz-logo.png';
import { SERVICES } from '../data/services';
import { prefersReducedMotion } from '../hooks/useAnimations';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services', hasDropdown: true },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate, onOpenEnquiry, onSelectService }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);

      const sections = ['home', 'services', 'gallery', 'about', 'testimonials', 'contact'];
      const scrollPos = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(`#${sections[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuRef.current || prefersReducedMotion()) return;
    if (mobileOpen) {
      gsap.fromTo(
        mobileMenuRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
      gsap.fromTo(
        mobileMenuRef.current.querySelectorAll('.mobile-nav-item'),
        { opacity: 0, x: -12 },
        { opacity: 1, x: 0, duration: 0.3, stagger: 0.05, ease: 'power2.out', delay: 0.08 }
      );
    }
  }, [mobileOpen]);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    setServicesOpen(false);
    setActiveSection(href);
    onNavigate(href);
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9F1]/95 backdrop-blur-md shadow-sm border-b border-[#F59A00]/15 py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Original Kriyative Mindz Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-2.5 group focus:outline-none"
          aria-label="Kriyative Mindz Home"
        >
          <img
            src={logoImg}
            alt="Kriyative Mindz — Creating Everlasting Memories"
            className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply contrast-125 brightness-105 transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </a>

        {/* Center: Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative inline-flex items-center gap-1 py-1.5 text-sm font-medium transition-colors duration-200 group ${
                      isActive ? 'text-[#F59A00]' : 'text-[#24201D] hover:text-[#F59A00]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <HiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#F59A00] to-[#FBBF24] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </a>

                  {servicesOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-64">
                      <div className="bg-[#FFF9F1] border border-[#F59A00]/20 rounded-2xl shadow-luxury p-2">
                        {SERVICES.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              setServicesOpen(false);
                              onSelectService(service);
                            }}
                            className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm text-[#24201D] hover:bg-[#F8EBDD] hover:text-[#F59A00] transition-colors flex items-center justify-between"
                          >
                            <span className="font-medium">{service.title}</span>
                            <HiArrowRight className="w-3.5 h-3.5 opacity-60" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1.5 text-sm font-medium transition-colors duration-200 group ${
                  isActive ? 'text-[#F59A00]' : 'text-[#24201D] hover:text-[#F59A00]'
                }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#F59A00] to-[#FBBF24] transition-all duration-300 ${
                    isActive ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: CTA Button + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onOpenEnquiry()}
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#F59A00] to-[#FBBF24] text-white font-semibold text-sm shadow-md shadow-[#F59A00]/25 hover:shadow-lg hover:shadow-[#F59A00]/35 hover:-translate-y-0.5 transition-all duration-300"
          >
            <FaCalendarAlt className="w-3.5 h-3.5" />
            <span>Plan Your Event</span>
            <HiArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-xl bg-[#F8EBDD] text-[#24201D] hover:text-[#F59A00] transition-colors"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <HiOutlineX className="w-6 h-6" />
            ) : (
              <HiOutlineMenuAlt3 className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          className="lg:hidden bg-[#FFF9F1]/98 backdrop-blur-lg border-t border-[#F59A00]/15 shadow-xl"
        >
          <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`mobile-nav-item px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  activeSection === link.href
                    ? 'bg-[#F8EBDD] text-[#F59A00]'
                    : 'text-[#24201D] hover:bg-[#F8EBDD]/60'
                }`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEnquiry();
              }}
              className="mobile-nav-item mt-3 w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#F59A00] to-[#FBBF24] text-white font-semibold text-sm shadow-md"
            >
              <FaCalendarAlt className="w-4 h-4" />
              <span>Plan Your Event</span>
              <HiArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
