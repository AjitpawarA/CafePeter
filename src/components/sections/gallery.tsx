'use client';
import { useState } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { galleryImages } from '@/lib/cafe-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = galleryImages.map(img => {
    const placeholder = PlaceHolderImages.find(p => p.id === img.id);
    return {
      ...img,
      ...placeholder
    }
  });

  return (
    <section id="gallery" className="bg-background">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">Moments at Peter</h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80">
            A glimpse into the warmth and charm of our cafe.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <AnimateOnScroll
              key={image.id}
              animationClass="animate-fade-in-up"
              className={`transition-all duration-500 ease-out`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div
                className="relative aspect-[3/2] rounded-lg overflow-hidden group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-300"
                onClick={() => setSelectedImage(image.imageUrl || null)}
              >
                <Image
                  src={image.imageUrl || '/placeholder.svg'}
                  alt={image.alt || 'Cafe gallery image'}
                  fill
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  data-ai-hint={image.imageHint}
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />
              </div>
            </AnimateOnScroll>
          ))}
        </div>

        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-[90vw] md:max-w-4xl p-0 bg-transparent border-0">
            {selectedImage && (
              <Image
                src={selectedImage}
                alt="Selected gallery image"
                width={1200}
                height={800}
                className="w-full h-auto object-contain rounded-lg"
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default Gallery;
