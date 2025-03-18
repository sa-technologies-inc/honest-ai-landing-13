
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  author: string;
  position: string;
  company: string;
}

const Testimonials = () => {
  const testimonials: Testimonial[] = [
    {
      quote: "We've worked with several AI vendors before, but honestAI was the first to actually deliver what they promised in the timeframe they committed to. Their agent simplified our customer service workflow and reduced response times by 65%.",
      author: "Sarah Johnson",
      position: "Director of Operations",
      company: "TechSmart Solutions"
    },
    {
      quote: "The 4-week timeline seemed impossible, but the team delivered a fully functional AI agent that has transformed how we process insurance claims. Their honest approach to AI development was refreshing.",
      author: "Michael Chen",
      position: "CTO",
      company: "InsureNow Group"
    },
    {
      quote: "What sets honestAI apart is their commitment to transparency. They're not selling magic - they're building practical AI solutions that solve real business problems. Our agent has exceeded our expectations in every way.",
      author: "Aisha Patel",
      position: "VP of Innovation",
      company: "Global Retail Inc."
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            What Our Clients Say
          </h2>
          <p className="text-lg text-muted-foreground">
            Real feedback from businesses using our AI agents in production.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative bg-card rounded-2xl p-8 md:p-12 border border-border shadow-sm">
            <Quote className="absolute top-8 left-8 h-16 w-16 text-primary/10 mb-4" />
            
            <div className="relative z-10">
              <blockquote className="text-xl md:text-2xl font-display mb-8 relative z-10 text-balance animate-fade-in">
                "{testimonials[activeIndex].quote}"
              </blockquote>
              
              <div className="flex flex-col animate-fade-in">
                <span className="font-semibold">{testimonials[activeIndex].author}</span>
                <span className="text-muted-foreground">
                  {testimonials[activeIndex].position}, {testimonials[activeIndex].company}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex justify-center mt-8 gap-4">
            <button
              onClick={prevTestimonial}
              className="p-2 rounded-full bg-background border border-border hover:bg-muted transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            
            <div className="flex items-center gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    index === activeIndex ? 'bg-primary' : 'bg-border'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
            
            <button
              onClick={nextTestimonial}
              className="p-2 rounded-full bg-background border border-border hover:bg-muted transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
