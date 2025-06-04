
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Cloud, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const EnterpriseAgents = () => {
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

    const element = document.getElementById('enterprise-agents');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const caseStudies = [
    {
      title: "Transforming Financial Advisory Workflows",
      description: "Automating documentation with generative AI to improve efficiency and compliance.",
      link: "/case-studies/virtual-assistant-banking",
      icon: <Cloud className="h-6 w-6 text-primary" />
    },
    {
      title: "AI-Powered Insurance Claims Processing",
      description: "Transforming claims processing with intelligent automation and fraud detection capabilities.",
      link: "/case-studies/insurance-claims-automation",
      icon: <Zap className="h-6 w-6 text-primary" />
    }
  ];

  return (
    <section id="enterprise-agents" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className={`max-w-4xl mx-auto text-center mb-16 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Enterprise AI agents that work
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Production-ready AI agents built on Google Cloud infrastructure, deployed with Genkit for efficient testing and debugging, delivered in weeks.
          </p>
        </div>

        {/* Desktop Layout */}
        <div className={`hidden md:grid md:grid-cols-2 gap-8 max-w-5xl mx-auto transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group"
            >
              <div className="flex items-center mb-6">
                <div className="bg-primary/10 rounded-lg p-3 mr-4">
                  {study.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 group-hover:text-primary transition-colors">
                  {study.title}
                </h3>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {study.description}
              </p>
              
              <Link to={study.link} className="inline-block">
                <Button variant="outline" className="group/btn">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className={`md:hidden space-y-6 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex items-start mb-4">
                <div className="bg-primary/10 rounded-lg p-3 mr-4 flex-shrink-0">
                  {study.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary transition-colors leading-tight">
                  {study.title}
                </h3>
              </div>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {study.description}
              </p>
              
              <Link to={study.link} className="inline-block">
                <Button variant="outline" className="group/btn w-full">
                  Read More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseAgents;
