import { Coffee, Users, UtensilsCrossed, Wifi } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const features = [
  {
    icon: <Coffee className="h-8 w-8 text-accent" />,
    title: 'Premium Coffee',
    description: 'Expertly brewed coffee to kickstart your day.',
  },
  {
    icon: <UtensilsCrossed className="h-8 w-8 text-accent" />,
    title: 'Quality Food',
    description: 'Delicious multi-cuisine dishes made with fresh ingredients.',
  },
  {
    icon: <Users className="h-8 w-8 text-accent" />,
    title: 'Calm Ambience',
    description: 'A stylish and serene space for you to relax and unwind.',
  },
  {
    icon: <Wifi className="h-8 w-8 text-accent" />,
    title: 'Co-working Friendly',
    description: 'Stay productive with our comfortable seating and free Wi-Fi.',
  },
];

const About = () => {
  return (
    <section id="about" className="bg-background">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">
            A Haven in Hinjewadi
          </h2>
          <p className="max-w-3xl mx-auto text-lg text-foreground/80 text-balance">
            Cafe Peter is a modern café offering premium coffee, continental, Italian and Asian cuisine in a calm, stylish ambience—perfect for hangouts and co-working.
          </p>
        </AnimateOnScroll>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <AnimateOnScroll
              key={feature.title}
              animationClass="animate-fade-in-up"
              className={`transition-all duration-500 ease-out`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Card className="h-full text-center bg-card border-2 border-transparent hover:border-accent/50 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
                <CardContent className="p-6 flex flex-col items-center">
                  <div className="p-4 bg-primary/10 rounded-full mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-headline font-semibold text-primary mb-2">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.description}</p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
