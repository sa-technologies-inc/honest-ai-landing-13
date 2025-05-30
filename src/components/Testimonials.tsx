
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "Working with this team was a game-changer for our business. They delivered exactly what they promised—a fully functional AI agent that automated our customer support within 4 weeks. Our response times improved by 75% and customer satisfaction scores increased significantly. No false promises, just results.",
    author: "Sarah Johnson",
    title: "VP of Operations, TechFlow Solutions"
  },
  {
    quote: "I was skeptical about the 4-week timeline, but they actually delivered ahead of schedule. The AI solution they built for our manufacturing processes has saved us over $50,000 per month in operational costs. Their no-nonsense approach and transparent communication made the entire process smooth and stress-free.",
    author: "Michael Chen",
    title: "Manufacturing Director, Precision Industries"
  },
  {
    quote: "After being burned by other AI vendors who overpromised and underdelivered, this team's honest approach was refreshing. They told us exactly what was possible, stayed within budget, and delivered a solution that our team actually uses daily. The ROI was evident within the first month of deployment.",
    author: "David Rodriguez",
    title: "CTO, Digital Commerce Corp"
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Client Feedback
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            What Our <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our clients have to say about our AI agent services and 4-week delivery process.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Testimonial Carousel */}
          <div className="bg-background p-8 rounded-lg shadow-sm border border-border min-h-[300px] flex flex-col justify-center">
            <div className="mb-6">
              <svg width="48" height="40" viewBox="0 0 24 20" fill="none" className="text-primary mx-auto">
                <path
                  d="M0 20V14.2858C0 12.5089 0.277778 10.9732 0.833333 9.67857C1.38889 8.38393 2.22222 7.28274 3.33333 6.375C4.44444 5.46726 5.88889 4.75 7.66667 4.22322V0C4.94444 0.723213 2.80556 2.05357 1.25 3.99107C0.416667 4.91072 0 5.26786 0 5.06249V0H24V5.06249C24 5.26786 23.5833 4.91072 22.75 3.99107C21.1944 2.05357 19.0556 0.723213 16.3333 0V4.22322C18.1111 4.75 19.5556 5.46726 20.6667 6.375C21.7778 7.28274 22.6111 8.38393 23.1667 9.67857C23.7222 10.9732 24 12.5089 24 14.2858V20H0Z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
              </svg>
            </div>
            
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <p className="text-lg text-foreground mb-8 leading-relaxed">
                "{testimonials[activeIndex].quote}"
              </p>
              <div>
                <h4 className="font-semibold text-lg mb-1">{testimonials[activeIndex].author}</h4>
                <p className="text-muted-foreground">{testimonials[activeIndex].title}</p>
              </div>
            </motion.div>
          </div>
          
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-6 w-6 text-primary group-hover:text-primary" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary/10 hover:bg-primary/20 flex items-center justify-center transition-colors duration-200 group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-6 w-6 text-primary group-hover:text-primary" />
          </button>
          
          {/* Carousel Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  activeIndex === index ? "bg-primary" : "bg-muted"
                }`}
                onClick={() => setActiveIndex(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
