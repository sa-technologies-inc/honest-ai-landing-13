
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
      challenge: "Manual documentation processes taking 4+ hours per client",
      result: "85% reduction in documentation time, 99.2% accuracy rate",
      link: "/case-studies/virtual-assistant-banking",
      icon: <Cloud className="h-8 w-8 text-primary" />
    },
    {
      title: "AI-Powered Insurance Claims Processing",
      description: "Transforming claims processing with intelligent automation and fraud detection capabilities.",
      challenge: "Processing 10,000+ claims monthly with 3-week average turnaround",
      result: "70% faster processing, $2.3M annual savings, 95% fraud detection accuracy",
      link: "/case-studies/insurance-claims-automation",
      icon: <Zap className="h-8 w-8 text-primary" />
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
        <div className={`hidden md:grid md:grid-cols-2 gap-8 max-w-6xl mx-auto transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group relative overflow-hidden"
            >
              {/* Gradient background overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl p-4 mr-6 group-hover:from-primary/30 group-hover:to-purple-500/30 transition-all duration-300">
                    {study.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 group-hover:text-primary transition-colors leading-tight">
                    {study.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                  {study.description}
                </p>
                
                {/* Challenge & Result */}
                <div className="mb-8 space-y-4">
                  <div className="bg-gray-50 border-l-4 border-gray-400 p-4 rounded-r-lg">
                    <p className="text-sm font-semibold text-gray-700 mb-1">Challenge:</p>
                    <p className="text-sm text-gray-600">{study.challenge}</p>
                  </div>
                  <div className="bg-green-50 border-l-4 border-green-400 p-4 rounded-r-lg">
                    <p className="text-sm font-semibold text-green-800 mb-1">Result:</p>
                    <p className="text-sm text-green-700">{study.result}</p>
                  </div>
                </div>
                
                <Link to={study.link} className="inline-block">
                  <Button 
                    variant="outline" 
                    className="group/btn border-2 border-primary/30 hover:border-primary hover:bg-primary/10 px-6 py-3 text-base font-semibold"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full opacity-50"></div>
              <div className="absolute bottom-4 left-4 w-3 h-3 border-2 border-primary/30 rounded-full"></div>
            </div>
          ))}
        </div>

        {/* Mobile Layout */}
        <div className={`md:hidden space-y-6 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-white border-2 border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group relative overflow-hidden"
            >
              {/* Gradient background overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-purple-50/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                <div className="flex items-start mb-4">
                  <div className="bg-gradient-to-br from-primary/20 to-purple-500/20 rounded-xl p-3 mr-4 flex-shrink-0 group-hover:from-primary/30 group-hover:to-purple-500/30 transition-all duration-300">
                    {study.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary transition-colors leading-tight">
                    {study.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {study.description}
                </p>
                
                {/* Challenge & Result - Mobile */}
                <div className="mb-6 space-y-3">
                  <div className="bg-gray-50 border-l-4 border-gray-400 p-3 rounded-r-lg">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Challenge:</p>
                    <p className="text-xs text-gray-600">{study.challenge}</p>
                  </div>
                  <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded-r-lg">
                    <p className="text-xs font-semibold text-green-800 mb-1">Result:</p>
                    <p className="text-xs text-green-700">{study.result}</p>
                  </div>
                </div>
                
                <Link to={study.link} className="inline-block">
                  <Button 
                    variant="outline" 
                    className="group/btn w-full border-2 border-primary/30 hover:border-primary hover:bg-primary/10"
                  >
                    Read More
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-4 right-4 w-2 h-2 bg-primary rounded-full opacity-50"></div>
              <div className="absolute bottom-4 left-4 w-3 h-3 border-2 border-primary/30 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EnterpriseAgents;
