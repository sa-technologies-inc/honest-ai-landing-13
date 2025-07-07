
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    quote: "The AI-enabled care management system built by Honest AI completely transformed our operations. We went from manually reviewing hundreds of patient cases a day to having automated triage and decision support within weeks. Our team now focuses on complex cases instead of administrative work—and we've seen both efficiency and care quality go up.",
    author: "Chief Operations Officer",
    title: "National Healthcare Network"
  },
  {
    quote: "We integrated Honest AI's vehicle image scanning agent into our claims process, and the results have been phenomenal. The system accurately detects damage from uploaded photos, estimates costs in real-time, and integrates with our repair vendor network. Turnaround time on initial estimates dropped from 48 hours to under 15 minutes.",
    author: "VP, Auto Insurance & Claims",
    title: ""
  },
  {
    quote: "Our operations team was drowning in repetitive manual workflows—from report generation to vendor follow-ups and internal ticket resolution. Honest AI built us a custom operations agent that automated over 70% of these tasks. What used to take hours now runs quietly in the background. We didn't just gain productivity—we reclaimed our team's strategic focus.",
    author: "Head of Business Operations",
    title: "Enterprise Services Company"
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
    <section id="testimonials" className="py-12 md:py-16 lg:py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 md:mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-blue-200 rounded-full bg-white/10">
            Client Feedback
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold mb-4 md:mb-6 text-white">
            What Our <span className="text-blue-300">Clients Say</span>
          </h2>
          <p className="text-base md:text-lg text-blue-100">
            Don't just take our word for it. Here's what our clients have to say about our AI agent services and 4-week delivery process.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Testimonial Carousel */}
          <div className="bg-white/10 backdrop-blur-sm p-4 md:p-8 lg:p-12 rounded-lg shadow-xl border border-white/20 min-h-[280px] md:min-h-[300px] flex flex-col justify-center mx-4 md:mx-16">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <p className="text-sm md:text-lg text-white mb-6 md:mb-8 leading-relaxed px-2 md:px-0">
                "{testimonials[activeIndex].quote}"
              </p>
              <div>
                <h4 className="font-semibold text-base md:text-lg mb-1 text-blue-200">{testimonials[activeIndex].author}</h4>
                <p className="text-sm md:text-base text-blue-300">{testimonials[activeIndex].title}</p>
              </div>
            </motion.div>
          </div>
          
          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 md:left-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors duration-200 group border border-white/30"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-white group-hover:text-blue-200" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 md:right-0 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm flex items-center justify-center transition-colors duration-200 group border border-white/30"
            aria-label="Next testimonial"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-white group-hover:text-blue-200" />
          </button>
          
          {/* Carousel Indicators */}
          <div className="flex justify-center mt-6 md:mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-colors duration-200 ${
                  activeIndex === index ? "bg-white" : "bg-white/50"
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
