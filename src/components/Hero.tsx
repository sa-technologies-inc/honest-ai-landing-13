
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-20 animate-float"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block animate-fade-in py-1 px-3 mb-6 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Launch in 4 Weeks
          </span>
          
          <h1 className="animate-slide-down text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-6 text-balance">
            AI Agents that actually <span className="text-primary">deliver</span> what you need
          </h1>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            No false promises. No marketing hype. Just honest AI solutions built to your specifications in 4 weeks, guaranteed.
          </p>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            For businesses <span className="text-primary font-medium">and</span> government agencies with enterprise-grade security requirements.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#pricing" 
              className="animate-fade-in inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]"
            >
              See Pricing
            </a>
            <a 
              href="#government" 
              className="animate-fade-in inline-flex h-12 items-center justify-center rounded-full bg-secondary px-8 text-base font-medium text-secondary-foreground shadow-sm transition-all duration-300 hover:bg-secondary/80"
            >
              Government Solutions
            </a>
            <Link 
              to="/login" 
              className="animate-fade-in inline-flex h-12 items-center justify-center rounded-full bg-white border border-gray-200 px-8 text-base font-medium text-gray-800 shadow-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]"
            >
              Client Login
            </Link>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#features" aria-label="Scroll down">
            <ArrowDown className="h-8 w-8 text-muted-foreground/50" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
