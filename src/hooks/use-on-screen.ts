"use client";

import { useState, useEffect, type RefObject } from 'react';

export function useOnScreen(ref: RefObject<HTMLElement>, rootMargin = '0px', triggerOnce = true) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntersecting(true);
          if (triggerOnce) {
            observer.unobserve(entry.target);
          }
        } else {
            if (!triggerOnce) {
                setIntersecting(false);
            }
        }
      },
      {
        rootMargin,
      }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [ref, rootMargin, triggerOnce]);

  return isIntersecting;
}
