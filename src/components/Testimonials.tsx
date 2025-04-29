
import { useState } from 'react';
import { motion } from 'framer-motion';

const testimonials = [
  {
    quote: "They're the only AI agent development company that actually delivered what they promised, on time and on budget.",
    author: "Sarah Johnson",
    position: "CTO, FinanceTech Inc.",
    image: "/placeholder.svg"
  },
  {
    quote: "The AI solution they built has saved our support team over 30 hours per week and improved our customer satisfaction scores by 22%.",
    author: "Michael Chen",
    position: "Head of Customer Success, CloudServe",
    image: "/placeholder.svg"
  },
  {
    quote: "Their 4-week delivery timeline seemed impossible, but they actually hit it, and the quality was outstanding.",
    author: "David Rodriguez",
    position: "Product Manager, RetailNow",
    image: "/placeholder.svg"
  },
];

// Animate variants for the testimonials
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
};

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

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

        <div className="max-w-4xl mx-auto">
          {/* Desktop Testimonials */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className={`bg-background p-6 rounded-lg shadow-sm border border-border ${
                  activeIndex === index ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setActiveIndex(index)}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <svg width="24" height="20" viewBox="0 0 24 20" fill="none" className="text-primary">
                      <path
                        d="M0 20V14.2858C0 12.5089 0.277778 10.9732 0.833333 9.67857C1.38889 8.38393 2.22222 7.28274 3.33333 6.375C4.44444 5.46726 5.88889 4.75 7.66667 4.22322V0C4.94444 0.723213 2.80556 2.05357 1.25 3.99107C0.416667 4.91072 0 5.26786 0 5.06249V0H24V5.06249C24 5.26786 23.5833 4.91072 22.75 3.99107C21.1944 2.05357 19.0556 0.723213 16.3333 0V4.22322C18.1111 4.75 19.5556 5.46726 20.6667 6.375C21.7778 7.28274 22.6111 8.38393 23.1667 9.67857C23.7222 10.9732 24 12.5089 24 14.2858V20H0Z"
                        fill="currentColor"
                        fillOpacity="0.2"
                      />
                    </svg>
                  </div>
                  <p className="text-foreground mb-6 flex-grow">{testimonial.quote}</p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.image}
                      alt={testimonial.author}
                      className="w-10 h-10 rounded-full object-cover mr-4"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.author}</h4>
                      <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Mobile testimonial carousel */}
          <div className="md:hidden">
            <div className="bg-background p-6 rounded-lg shadow-sm border border-border">
              <div className="mb-4">
                <svg width="24" height="20" viewBox="0 0 24 20" fill="none" className="text-primary">
                  <path
                    d="M0 20V14.2858C0 12.5089 0.277778 10.9732 0.833333 9.67857C1.38889 8.38393 2.22222 7.28274 3.33333 6.375C4.44444 5.46726 5.88889 4.75 7.66667 4.22322V0C4.94444 0.723213 2.80556 2.05357 1.25 3.99107C0.416667 4.91072 0 5.26786 0 5.06249V0H24V5.06249C24 5.26786 23.5833 4.91072 22.75 3.99107C21.1944 2.05357 19.0556 0.723213 16.3333 0V4.22322C18.1111 4.75 19.5556 5.46726 20.6667 6.375C21.7778 7.28274 22.6111 8.38393 23.1667 9.67857C23.7222 10.9732 24 12.5089 24 14.2858V20H0Z"
                    fill="currentColor"
                    fillOpacity="0.2"
                  />
                </svg>
              </div>
              <p className="text-foreground mb-6">{testimonials[activeIndex].quote}</p>
              <div className="flex items-center">
                <img
                  src={testimonials[activeIndex].image}
                  alt={testimonials[activeIndex].author}
                  className="w-10 h-10 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold">{testimonials[activeIndex].author}</h4>
                  <p className="text-sm text-muted-foreground">{testimonials[activeIndex].position}</p>
                </div>
              </div>
            </div>
            
            {/* Carousel controls */}
            <div className="flex justify-center mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  className={`w-2 h-2 rounded-full mx-1 ${
                    activeIndex === index ? "bg-primary" : "bg-muted"
                  }`}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
