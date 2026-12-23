import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

const ScrollToHashElement = () => {
  const { hash, pathname } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    // Keep links to the original software section working.
    const id = hash === '#sfw-section' ? 'software-section' : hash.slice(1);
    const section = id && document.getElementById(id);
    if (section) {
      section.focus({ preventScroll: true });
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({ behavior: reducedMotion || navigation === 'POP' ? 'auto' : 'smooth' });
    } else if (navigation !== 'POP') {
      document.getElementById('main')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }, [hash, pathname, navigation]);

  return null;
};

export default ScrollToHashElement;
