'use client';
import { useEffect, useState } from 'react';

const Bubbles = () => {
  const [bubbles, setBubbles] = useState<JSX.Element[]>([]);

  useEffect(() => {
    const createBubble = () => {
      const size = Math.random() * 60 + 10;
      const left = Math.random() * 100;
      const animationDuration = Math.random() * 15 + 10;
      const animationDelay = Math.random() * 5;

      return (
        <div
          key={Date.now() + Math.random()}
          className="absolute bottom-0 rounded-full bg-accent/20 animate-bubble-up"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            animationDuration: `${animationDuration}s`,
            animationDelay: `${animationDelay}s`,
          }}
        />
      );
    };

    const interval = setInterval(() => {
      setBubbles((prev) => [...prev.slice(-30), createBubble()]);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return <div className="absolute inset-0 z-0 overflow-hidden">{bubbles}</div>;
};

export default Bubbles;
