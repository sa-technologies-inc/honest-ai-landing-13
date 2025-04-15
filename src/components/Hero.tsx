
import { ArrowDown, Clock, Shield, MessageSquare, FileCheck } from 'lucide-react';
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
            Custom AI Solutions in 4 Weeks
          </span>
          
          <h1 className="animate-slide-down text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-6 text-balance">
            AI Consulting Services That <span className="text-primary">Deliver</span> Real Results
          </h1>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Looking for an AI development company that actually delivers what it promises? We design and develop production-ready custom AI solutions in just 4 weeks.
          </p>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            No bloated timelines. No inflated budgets. Just practical, transparent AI consulting services with measurable outcomes.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#services" 
              className="animate-fade-in inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]"
            >
              Our Services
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
        
        {/* Key Benefits */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in">
            <Clock className="h-6 w-6 text-primary mb-2" />
            <h3 className="font-medium mb-1">4-Week Delivery</h3>
            <p className="text-sm text-muted-foreground">Guaranteed timeline</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: "100ms" }}>
            <Shield className="h-6 w-6 text-primary mb-2" />
            <h3 className="font-medium mb-1">Enterprise Grade</h3>
            <p className="text-sm text-muted-foreground">Rigorous security</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: "200ms" }}>
            <FileCheck className="h-6 w-6 text-primary mb-2" />
            <h3 className="font-medium mb-1">Custom Solutions</h3>
            <p className="text-sm text-muted-foreground">Built for your needs</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in" style={{ animationDelay: "300ms" }}>
            <MessageSquare className="h-6 w-6 text-primary mb-2" />
            <h3 className="font-medium mb-1">Clear Communication</h3>
            <p className="text-sm text-muted-foreground">No jargon or hype</p>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <a href="#services" aria-label="Scroll down">
            <ArrowDown className="h-8 w-8 text-muted-foreground/50" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
