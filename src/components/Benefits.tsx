
import { CheckCircle, Clock, Shield, Zap } from 'lucide-react';

const Benefits = () => {
  const benefits = [
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "No False Promises",
      description: "We tell you exactly what we can deliver and stick to it. No overpromising, no underdelivering."
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "4-Week Delivery",
      description: "Your custom AI agent will be built and deployed within 4 weeks, guaranteed."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Enterprise Security",
      description: "Built with enterprise-grade security standards from day one."
    },
    {
      icon: <Zap className="h-8 w-8 text-primary" />,
      title: "No-BS Approach",
      description: "Clear communication and honest feedback at every step of the development process."
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-white md:bg-white mobile:bg-[#051836]">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-gray-800 md:text-gray-800 mobile:text-white">
            Honest AI Development
          </h2>
          <p className="text-lg text-gray-600 md:text-gray-600 mobile:text-gray-200">
            We believe in straightforward communication and delivering exactly what we promise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-xl bg-gray-50 md:bg-gray-50 mobile:bg-white/10 mobile:backdrop-blur-sm mobile:border mobile:border-white/20 hover:shadow-lg transition-shadow duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4 flex justify-center">
                {benefit.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800 md:text-gray-800 mobile:text-white">
                {benefit.title}
              </h3>
              <p className="text-gray-600 md:text-gray-600 mobile:text-gray-200">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        {/* Book a Meeting CTA */}
        <div className="text-center">
          <a 
            href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-md"
          >
            Book a Meeting
          </a>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
