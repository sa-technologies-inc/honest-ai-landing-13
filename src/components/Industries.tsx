
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Building2, Shield, Users, Factory, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Industries = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('industries');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const handleLearnMore = (industryPath: string) => {
    // Navigate to the industry page and ensure it scrolls to top
    navigate(industryPath);
    
    // Add a small delay to ensure navigation is complete, then scroll to top
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 100);
  };

  const industries = [
    {
      icon: <ShoppingCart className="h-8 w-8 text-primary" />,
      title: "Retail",
      description: "Customer service automation, inventory optimization, and personalized shopping experiences.",
      solutions: ["AI Chatbots", "Demand Forecasting", "Recommendation Engines"],
      link: "/industries/retail"
    },
    {
      icon: <Building2 className="h-8 w-8 text-primary" />,
      title: "Banking",
      description: "Fraud detection, loan processing automation, and intelligent customer support systems.",
      solutions: ["Risk Assessment", "Document Processing", "Compliance Monitoring"],
      link: "/industries/banking"
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Insurance",
      description: "Claims processing, risk evaluation, and automated underwriting solutions.",
      solutions: ["Claims Automation", "Risk Analysis", "Customer Onboarding"],
      link: "/industries/insurance"
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Government",
      description: "Citizen service automation, document processing, and administrative efficiency.",
      solutions: ["Public Service Bots", "Form Processing", "Data Analytics"],
      link: "/industries/government"
    },
    {
      icon: <Factory className="h-8 w-8 text-primary" />,
      title: "Manufacturing",
      description: "Quality control, predictive maintenance, and supply chain optimization.",
      solutions: ["Predictive Analytics", "Quality Assurance", "Process Optimization"],
      link: "/industries/manufacturing"
    }
  ];

  return (
    <section id="industries" className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-6">
        <div className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Industries We Serve
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Industries we serve
          </h2>
          <p className="text-lg text-muted-foreground">
            Trusted by organizations across critical sectors to deliver production-ready AI solutions.
          </p>
        </div>

        {/* Desktop Layout - First 3 industries in one row, last 2 centered */}
        <div className="hidden lg:block max-w-6xl mx-auto">
          {/* First row - 3 industries */}
          <div className={`grid grid-cols-3 gap-8 mb-8 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            {industries.slice(0, 3).map((industry, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary/30 relative overflow-hidden group h-full flex flex-col"
              >
                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      {industry.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-center group-hover:text-primary transition-colors duration-300">{industry.title}</h3>
                  <p className="text-muted-foreground mb-6 text-center text-sm leading-relaxed flex-grow">
                    {industry.description}
                  </p>
                  <div className="mb-6 h-16 flex flex-col justify-start">
                    <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {industry.solutions.join(", ")}
                    </p>
                  </div>
                  <div className="text-left mt-auto">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="group/btn border-primary/20 hover:border-primary hover:bg-primary/10"
                      onClick={() => handleLearnMore(industry.link)}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Second row - 2 industries centered */}
          <div className={`flex justify-center transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
            <div className="grid grid-cols-2 gap-8 max-w-2xl w-full">
              {industries.slice(3).map((industry, index) => (
                <div
                  key={index + 3}
                  className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary/30 relative overflow-hidden group h-full flex flex-col"
                >
                  {/* Background gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    <div className="flex justify-center mb-4">
                      <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                        {industry.icon}
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-center group-hover:text-primary transition-colors duration-300">{industry.title}</h3>
                    <p className="text-muted-foreground mb-6 text-center text-sm leading-relaxed flex-grow">
                      {industry.description}
                    </p>
                    <div className="mb-6 h-16 flex flex-col justify-start">
                      <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {industry.solutions.join(", ")}
                      </p>
                    </div>
                    <div className="text-left mt-auto">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="group/btn border-primary/20 hover:border-primary hover:bg-primary/10"
                        onClick={() => handleLearnMore(industry.link)}
                      >
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tablet Layout - 2x2 grid + 1 centered */}
        <div className={`hidden md:block lg:hidden max-w-4xl mx-auto transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          {/* First two rows - 2x2 grid */}
          <div className="grid grid-cols-2 gap-6 mb-6">
            {industries.slice(0, 4).map((industry, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary/30 relative overflow-hidden group h-full flex flex-col"
              >
                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      {industry.icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-center group-hover:text-primary transition-colors duration-300">{industry.title}</h3>
                  <p className="text-muted-foreground mb-6 text-center text-sm leading-relaxed flex-grow">
                    {industry.description}
                  </p>
                  <div className="mb-6 h-16 flex flex-col justify-start">
                    <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {industry.solutions.join(", ")}
                    </p>
                  </div>
                  <div className="text-left mt-auto">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="group/btn border-primary/20 hover:border-primary hover:bg-primary/10"
                      onClick={() => handleLearnMore(industry.link)}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Last industry centered */}
          <div className="flex justify-center">
            <div className="max-w-sm w-full">
              <div className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary/30 relative overflow-hidden group h-full flex flex-col">
                {/* Background gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex justify-center mb-4">
                    <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                      {industries[4].icon}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-center group-hover:text-primary transition-colors duration-300">{industries[4].title}</h3>
                  <p className="text-muted-foreground mb-6 text-center text-sm leading-relaxed flex-grow">
                    {industries[4].description}
                  </p>
                  <div className="mb-6 h-16 flex flex-col justify-start">
                    <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {industries[4].solutions.join(", ")}
                    </p>
                  </div>
                  <div className="text-left mt-auto">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="group/btn border-primary/20 hover:border-primary hover:bg-primary/10"
                      onClick={() => handleLearnMore(industries[4].link)}
                    >
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Layout - Single column */}
        <div className={`md:hidden space-y-6 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:border-primary/30 relative overflow-hidden group"
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {industry.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center group-hover:text-primary transition-colors duration-300">{industry.title}</h3>
                <p className="text-muted-foreground mb-6 text-center leading-relaxed">
                  {industry.description}
                </p>
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {industry.solutions.join(", ")}
                  </p>
                </div>
                <div className="text-left">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="group/btn w-full border-primary/20 hover:border-primary hover:bg-primary/10"
                    onClick={() => handleLearnMore(industry.link)}
                  >
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
