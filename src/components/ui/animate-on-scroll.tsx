"use client";

import { useRef, type ReactNode } from 'react';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';

interface AnimateOnScrollProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  animationClass?: string;
  triggerOnce?: boolean;
}

export function AnimateOnScroll({ children, className, animationClass = 'animate-fade-in-up', triggerOnce = true, ...props }: AnimateOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref, '0px', triggerOnce);

  return (
    <div
      ref={ref}
      className={cn(
        'transition-opacity duration-1000 ease-out',
        isVisible ? 'opacity-100' : 'opacity-0',
        isVisible ? animationClass : 'translate-y-5',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
