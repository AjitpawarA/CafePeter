import { fullMenu } from '@/lib/cafe-data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const FullMenu = () => {
  const categories = [...new Set(fullMenu.map((item) => item.category))];

  return (
    <section id="menu" className="bg-background">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">Our Full Menu</h2>
          <p className="max-w-2xl mx-auto text-lg text-foreground/80">
            A wide variety of flavors to satisfy every craving.
          </p>
        </AnimateOnScroll>

        <AnimateOnScroll animationClass="animate-fade-in-up" style={{ transitionDelay: '200ms' }}>
          <Tabs defaultValue={categories[0]} className="w-full">
            <div className="flex justify-center">
              <TabsList className="grid w-full max-w-2xl grid-cols-2 sm:grid-cols-3 md:grid-cols-5 h-auto mb-8 bg-muted rounded-lg">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="text-muted-foreground data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-lg rounded-md"
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
            
            {categories.map((category) => (
              <TabsContent key={category} value={category}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {fullMenu
                    .filter((item) => item.category === category)
                    .map((item) => (
                      <Card key={item.id} className="overflow-hidden flex flex-col bg-card">
                        <CardHeader>
                          <CardTitle className="font-headline text-xl text-primary">{item.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                          <p className="text-foreground/70">{item.description}</p>
                        </CardContent>
                        <CardFooter>
                          <p className="text-lg font-bold text-accent">₹{item.price}</p>
                        </CardFooter>
                      </Card>
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </AnimateOnScroll>
      </div>
    </section>
  );
};

export default FullMenu;
