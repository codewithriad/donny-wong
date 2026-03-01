import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface UseNavScrollOptions {
  threshold?: number;
}

export const useNavScroll = ({ threshold = 80 }: UseNavScrollOptions = {}) => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const trigger = ScrollTrigger.create({
      start: `${threshold}px top`,
      end: 'max',
      onUpdate: (self) => {
        if (self.progress > 0) {
          nav.classList.add('nav-scrolled');
          nav.classList.remove('nav-transparent');
        } else {
          nav.classList.remove('nav-scrolled');
          nav.classList.add('nav-transparent');
        }
      },
    });

    // Set initial state
    if (window.scrollY > threshold) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.add('nav-transparent');
    }

    return () => {
      trigger.kill();
    };
  }, [threshold]);

  return navRef;
};
