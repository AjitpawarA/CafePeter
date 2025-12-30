import { Star, StarHalf } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { reviews } from '@/lib/cafe-data';
import { AnimateOnScroll } from '../ui/animate-on-scroll';

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex text-accent">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} fill="currentColor" className="h-5 w-5" />
      ))}
      {halfStar && <StarHalf key="half" fill="currentColor" className="h-5 w-5" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-5 w-5" />
      ))}
    </div>
  );
};

const Reviews = () => {
  return (
    <section id="reviews" className="bg-background">
      <div className="container mx-auto px-4">
        <AnimateOnScroll animationClass="animate-fade-in-up" className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">Words from Our Guests</h2>
          <div className="flex justify-center items-center space-x-2">
            <StarRating rating={3.8} />
            <span className="font-bold text-lg text-foreground/80">3.8 / 5</span>
          </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
             <AnimateOnScroll
              key={review.id}
              animationClass="animate-fade-in-up"
              className={`transition-all duration-500 ease-out`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Card className="h-full bg-card border-l-4 border-accent shadow-lg">
                <CardContent className="p-6">
                  <p className="text-lg italic text-foreground/90 mb-4">&quot;{review.text}&quot;</p>
                  <p className="font-semibold text-primary">- {review.author}</p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
