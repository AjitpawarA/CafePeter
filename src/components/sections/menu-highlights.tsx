import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { menuHighlights } from '@/lib/cafe-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const MenuHighlights = () => {
    const items = menuHighlights.map(item => {
    const placeholder = PlaceHolderImages.find(p => p.id === item.id);
    return {
      ...item,
      ...placeholder
    }
  });

  return (
    <section id="menu-highlights" className="bg-primary/5">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">
            Our Signature Selections
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80">
            Discover the dishes and drinks our customers love the most.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <AnimateOnScroll
              key={item.id}
              animationClass="animate-fade-in-up"
              className={`transition-all duration-500 ease-out`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Card className="group overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                <div className="relative aspect-square">
                  <Image
                    src={item.imageUrl || '/placeholder.svg'}
                    alt={item.name}
                    fill
                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    data-ai-hint={item.imageHint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl text-primary">{item.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex items-end justify-end">
                   <p className="text-2xl font-bold gold-gradient-text">₹{item.price}</p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
