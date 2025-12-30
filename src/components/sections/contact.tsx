import { Clock, MapPin, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const Contact = () => {
  return (
    <section id="contact" className="bg-primary/5">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">Visit Us</h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80">
            We can&apos;t wait to serve you. Find us at the heart of Hinjewadi.
          </p>
        </AnimateOnScroll>
        
        <AnimateOnScroll animationClass="animate-fade-in-up" style={{ transitionDelay: '200ms' }}>
          <div className="max-w-4xl mx-auto bg-card rounded-lg shadow-xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center">
                <MapPin className="h-10 w-10 text-accent mb-3" />
                <h3 className="text-lg font-semibold text-primary">Address</h3>
                <p className="text-foreground/80">Hinjewadi, Pune</p>
              </div>
              <div className="flex flex-col items-center">
                <Phone className="h-10 w-10 text-accent mb-3" />
                <h3 className="text-lg font-semibold text-primary">Phone</h3>
                <p className="text-foreground/80">077670 09797</p>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-10 w-10 text-accent mb-3" />
                <h3 className="text-lg font-semibold text-primary">Timings</h3>
                <p className="text-foreground/80">10:00 AM – 11:00 PM</p>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t flex flex-col sm:flex-row justify-center items-center gap-4">
              <Button size="lg" className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 transition-transform duration-300 hover:scale-105">
                <Phone className="mr-2 h-4 w-4" /> Call Now
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-transform duration-300 hover:scale-105">
                <MapPin className="mr-2 h-4 w-4" /> Get Directions
              </Button>
               <Button size="lg" className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90 transition-transform duration-300 hover:scale-105">
                Order Online
              </Button>
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default Contact;
