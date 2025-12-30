'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Bubbles from '../ui/bubbles';

const Hero = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden p-0">
      <div className="absolute inset-0 z-0">
        {heroImage && (
            <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/20"></div>
        <Bubbles />
      </div>
      
      <div className="relative z-10 flex flex-col items-center animate-fade-in-up animation-delay-300">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold font-headline text-accent mb-4 drop-shadow-lg animate-text-reveal">
          CAFE PETER
        </h1>
        <div className="h-1 w-32 bg-accent mb-6 animate-underline"></div>
        <p className="text-lg md:text-xl lg:text-2xl text-white/90 mb-8 max-w-2xl text-balance drop-shadow-md">
          Coffee • Continental • Italian • Asian Cuisine
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-transform duration-300 hover:scale-105 shadow-lg">
            <Link href="#menu">View Menu</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-accent text-accent bg-black/20 hover:bg-accent hover:text-accent-foreground transition-transform duration-300 hover:scale-105 shadow-lg">
            <Link href="#contact">Reserve a Table</Link>
          </Button>
        </div>
      </div>
      <style jsx>{`
        @keyframes text-reveal {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes underline {
          from { width: 0; }
          to { width: 8rem; }
        }
        .animate-text-reveal {
          animation: text-reveal 1s ease-out 0.5s both;
        }
        .animate-underline {
          animation: underline 0.8s ease-out 1s both;
        }
        .animate-fade-in-up {
           animation: text-reveal 1s ease-out both;
        }
      `}</style>
    </section>
  );
};

export default Hero;
