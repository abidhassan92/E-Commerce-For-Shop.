
import React, { useState, useEffect, useRef, ReactNode } from 'react';

interface ScrollAnimatorProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const ScrollAnimator: React.FC<ScrollAnimatorProps> = ({ children, className, style }) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, []);

  return (
    <div
      ref={elementRef}
      className={`scroll-anim ${isVisible ? 'is-visible' : ''} ${className || ''}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default ScrollAnimator;
