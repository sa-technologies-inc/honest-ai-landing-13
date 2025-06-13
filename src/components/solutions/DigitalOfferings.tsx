
import { Code, Smartphone, ShoppingCart, Settings, Brain, TrendingUp } from 'lucide-react';

const DigitalOfferings = () => {
  const offerings = [
    {
      icon: Code,
      title: "Website Development",
      description: "Custom websites built for performance and user experience"
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications"
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Development",
      description: "Complete online store solutions with payment integration"
    },
    {
      icon: Settings,
      title: "CMS Development",
      description: "Content management systems tailored to your needs"
    },
    {
      icon: Brain,
      title: "AI Solutions",
      description: "Intelligent automation and machine learning implementations"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "Strategic digital presence and growth optimization"
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our Digital Offerings
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive digital solutions to transform your business and drive growth
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offerings.map((offering, index) => {
            const IconComponent = offering.icon;
            return (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors duration-300 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg mr-4">
                    <IconComponent className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {offering.title}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {offering.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default DigitalOfferings;
