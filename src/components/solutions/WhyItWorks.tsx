
import { Check, Zap, Shield, TrendingUp } from 'lucide-react';

const WhyItWorks = () => {
  const features = [
    {
      icon: Check,
      title: "Custom-Built",
      description: "No generic templates—each agent is purpose-designed for your use case."
    },
    {
      icon: Zap,
      title: "Fast to Deploy",
      description: "Most go live within weeks, not quarters."
    },
    {
      icon: Shield,
      title: "Secure by Default",
      description: "Designed with enterprise security and data governance in mind."
    },
    {
      icon: TrendingUp,
      title: "Scalable",
      description: "Built to grow and adapt as your needs evolve."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Every Solution is<span className="text-primary">:</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center bg-white p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-primary/10 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <feature.icon className="text-primary h-8 w-8 md:h-10 md:w-10" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-base md:text-lg">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyItWorks;
