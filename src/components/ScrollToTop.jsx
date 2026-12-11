import { useState, useEffect } from 'react';
import { FaArrowUp } from 'react-icons/fa6';

export default function ScrollToTop({ onScrollTop }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={onScrollTop}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-gradient-to-br from-brand-orange to-brand-gold text-white shadow-glow hover:scale-110 active:scale-95 transition-all duration-200 flex items-center justify-center"
    >
      <FaArrowUp className="w-4 h-4" />
    </button>
  );
}
