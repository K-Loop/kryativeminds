import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from './hooks/useLenis';
import IntroScreen from './components/IntroScreen';
import RouteLoader from './components/RouteLoader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import ContactCTA from './components/ContactCTA';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import EnquiryModal from './components/EnquiryModal';
import ServiceModal from './components/ServiceModal';

const ROUTE_LABELS = {
  '#home': 'Navigating to Home',
  '#services': 'Exploring Services',
  '#gallery': 'Opening Portfolio Gallery',
  '#about': 'About Kriyative Mindz',
  '#why-us': 'Why Choose Us',
  '#testimonials': 'Client Testimonials',
  '#contact': 'Event Consultation',
};

export default function App() {
  const { scrollTo } = useLenis();
  const [showIntro, setShowIntro] = useState(true);
  const [routeState, setRouteState] = useState({ active: false, label: '' });
  const [enquiryState, setEnquiryState] = useState({ open: false, data: null });
  const [selectedService, setSelectedService] = useState(null);
  const [galleryCategory, setGalleryCategory] = useState('All');
  const routeTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (routeTimerRef.current) clearTimeout(routeTimerRef.current);
    };
  }, []);

  const navigateWithLoader = (target) => {
    if (routeTimerRef.current) clearTimeout(routeTimerRef.current);

    const label =
      target === 0 ? 'Back to Top' : ROUTE_LABELS[target] || 'Loading Section';
    setRouteState({ active: true, label });
    scrollTo(target);

    routeTimerRef.current = setTimeout(() => {
      setRouteState({ active: false, label: '' });
    }, 1350);
  };

  const handleOpenEnquiry = (data = null) => {
    setEnquiryState({ open: true, data });
  };

  const handleCloseEnquiry = () => {
    setEnquiryState({ open: false, data: null });
  };

  const handleViewGalleryFromService = (category) => {
    setGalleryCategory(category || 'All');
    navigateWithLoader('#gallery');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F1] text-[#24201D] overflow-x-clip">
      {showIntro && (
        <IntroScreen
          onComplete={() => {
            setShowIntro(false);
            setTimeout(() => ScrollTrigger.refresh(), 60);
          }}
        />
      )}

      <RouteLoader active={routeState.active} label={routeState.label} />

      <Navbar
        onNavigate={navigateWithLoader}
        onOpenEnquiry={handleOpenEnquiry}
        onSelectService={setSelectedService}
      />

      <main className="flex-1">
        <Hero
          onOpenEnquiry={handleOpenEnquiry}
          onWatchWork={() => navigateWithLoader('#gallery')}
        />

        <Services onSelectService={setSelectedService} />

        <Gallery
          activeCategory={galleryCategory}
          onCategoryChange={setGalleryCategory}
        />

        <About onKnowMore={() => navigateWithLoader('#why-us')} />

        <WhyChooseUs />

        <Testimonials />

        <ContactCTA onOpenEnquiry={handleOpenEnquiry} />
      </main>

      <Footer
        onNavigate={navigateWithLoader}
        onSelectService={setSelectedService}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <ScrollToTop onScrollTop={() => navigateWithLoader(0)} />

      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onPlanEvent={handleOpenEnquiry}
        onViewGallery={handleViewGalleryFromService}
      />

      {enquiryState.open && (
        <EnquiryModal
          isOpen={enquiryState.open}
          initialData={enquiryState.data}
          onClose={handleCloseEnquiry}
        />
      )}
    </div>
  );
}
