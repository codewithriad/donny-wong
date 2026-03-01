import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';

gsap.registerPlugin(ScrollTrigger);

interface UseCounterOptions {
  end: number;
  duration?: number;
  suffix?: string;
}

export const useGSAPCounter = ({ end, duration = 2, suffix = '' }: UseCounterOptions) => {
  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const counter = { value: 0 };

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        if (hasAnimated.current) return;
        hasAnimated.current = true;

        gsap.to(counter, {
          value: end,
          duration,
          ease: 'power2.out',
          onUpdate: () => {
            if (el) {
              el.textContent = `${Math.ceil(counter.value)}${suffix}`;
            }
          },
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [end, duration, suffix]);

  return elementRef;
};
