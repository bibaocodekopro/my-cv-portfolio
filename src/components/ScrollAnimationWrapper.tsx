// components/ScrollAnimationWrapper.tsx
import { useEffect, useRef, ReactNode } from 'react';

interface ScrollAnimationWrapperProps {
  children: ReactNode;
  animation?: string;
  threshold?: number;
}

const ScrollAnimationWrapper = ({ 
  children, 
  animation = 'animate-fade-in-up',
  threshold = 0.3 
}: ScrollAnimationWrapperProps) => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(animation);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin: '50px',
      }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, [animation, threshold]);

  return (
    <section ref={sectionRef} className="opacity-0">
      {children}
    </section>
  );
};

export default ScrollAnimationWrapper;