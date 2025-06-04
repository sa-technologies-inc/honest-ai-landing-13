
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Building2, Shield, Users, Factory, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Industries = () => {
  const [isVisible, setIsVisible] = useState(false);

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
    <section id="industries" className="py-20 bg-muted/30">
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
                className="bg-background rounded-lg p-6 shadow-sm border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  {industry.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">{industry.title}</h3>
                <p className="text-muted-foreground mb-4 text-center text-sm">
                  {industry.description}
                </p>
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                  <p className="text-sm text-muted-foreground">
                    {industry.solutions.join(", ")}
                  </p>
                </div>
                <div className="text-center">
                  <Link to={industry.link}>
                    <Button variant="outline" size="sm" className="group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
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
                  className="bg-background rounded-lg p-6 shadow-sm border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
                >
                  <div className="flex justify-center mb-4">
                    {industry.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-center">{industry.title}</h3>
                  <p className="text-muted-foreground mb-4 text-center text-sm">
                    {industry.description}
                  </p>
                  <div className="mb-6">
                    <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                    <p className="text-sm text-muted-foreground">
                      {industry.solutions.join(", ")}
                    </p>
                  </div>
                  <div className="text-center">
                    <Link to={industry.link}>
                      <Button variant="outline" size="sm" className="group">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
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
                className="bg-background rounded-lg p-6 shadow-sm border border-border hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <div className="flex justify-center mb-4">
                  {industry.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">{industry.title}</h3>
                <p className="text-muted-foreground mb-4 text-center text-sm">
                  {industry.description}
                </p>
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                  <p className="text-sm text-muted-foreground">
                    {industry.solutions.join(", ")}
                  </p>
                </div>
                <div className="text-center">
                  <Link to={industry.link}>
                    <Button variant="outline" size="sm" className="group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          {/* Last industry centered */}
          <div className="flex justify-center">
            <div className="max-w-sm w-full">
              <div className="bg-background rounded-lg p-6 shadow-sm border border-border hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="flex justify-center mb-4">
                  {industries[4].icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center">{industries[4].title}</h3>
                <p className="text-muted-foreground mb-4 text-center text-sm">
                  {industries[4].description}
                </p>
                <div className="mb-6">
                  <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                  <p className="text-sm text-muted-foreground">
                    {industries[4].solutions.join(", ")}
                  </p>
                </div>
                <div className="text-center">
                  <Link to={industries[4].link}>
                    <Button variant="outline" size="sm" className="group">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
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
              className="bg-background rounded-lg p-6 shadow-sm border border-border hover:shadow-lg transition-all duration-300"
            >
              <div className="flex justify-center mb-4">
                {industry.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center">{industry.title}</h3>
              <p className="text-muted-foreground mb-4 text-center">
                {industry.description}
              </p>
              <div className="mb-6">
                <p className="text-sm font-medium text-foreground mb-2">Key Solutions:</p>
                <p className="text-sm text-muted-foreground">
                  {industry.solutions.join(", ")}
                </p>
              </div>
              <div className="text-center">
                <Link to={industry.link}>
                  <Button variant="outline" size="sm" className="group w-full">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
