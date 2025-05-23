import { Clock, Shield, MessageSquare, FileCheck } from 'lucide-react';
const Hero = () => {
  return <section className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-200 rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-300 rounded-full filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-1/3 w-64 h-64 bg-primary/10 rounded-full filter blur-xl opacity-30 animate-float-slow"></div>
        <div className="absolute bottom-40 left-1/3 w-72 h-72 bg-primary/20 rounded-full filter blur-xl opacity-30 animate-float-medium"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block animate-fade-in py-1 px-3 mb-6 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10 shadow-sm">
            Custom AI Solutions in 4 Weeks
          </span>
          
          <h1 className="animate-slide-down text-4xl md:text-6xl lg:text-7xl font-display font-bold tracking-tight mb-6 text-balance">
            <span className="text-primary">AI Agent Services</span> That Deliver Results
          </h1>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Looking for an AI development company that actually delivers what it promises? We design and develop production-ready custom AI solutions.
          </p>
          
          <p className="animate-fade-in text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            No false promises. No marketing hype. Just practical, transparent AI agent services built to your specifications in 4 weeks, guaranteed.
          </p>
          
          <div className="mt-6">
            <a href="#contact" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-md transition-all duration-300 hover:bg-primary/90 hover:shadow-lg animate-fade-in">
              Get Started Today
            </a>
          </div>
        </div>
        
        {/* Key Benefits */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300">
            <Clock className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold">4-Week Delivery</h3>
            <p className="text-sm text-muted-foreground">Guaranteed timeline</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300" style={{
          animationDelay: "100ms"
        }}>
            <Shield className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold">Enterprise Grade</h3>
            <p className="text-sm text-muted-foreground">Rigorous security</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300" style={{
          animationDelay: "200ms"
        }}>
            <FileCheck className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold">Custom Solutions</h3>
            <p className="text-sm text-muted-foreground">Built for your needs</p>
          </div>
          <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300" style={{
          animationDelay: "300ms"
        }}>
            <MessageSquare className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold">No-BS Approach</h3>
            <p className="text-sm text-muted-foreground">Clear communication & feedback</p>
          </div>
        </div>
      </div>
    </section>;
};
export default Hero;