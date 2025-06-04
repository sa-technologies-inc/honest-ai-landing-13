import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Factory, TrendingUp, CheckCircle, Settings } from 'lucide-react';

const Manufacturing = () => {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <section id="manufacturing-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
        {/* Background with manufacturing-specific image and enhanced blue overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1565003615167-1b7dfeae0059?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')`
          }} />
          {/* Enhanced blue overlay for better content visibility */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/70 via-[#051836]/75 to-[#0a2851]/80"></div>
        </div>
        
        {/* Main Hero Content */}
        <div className="relative z-10 container mx-auto px-6 py-12 min-h-[calc(81vh-5rem)] flex items-center">
          {isMobile ? (
            /* Mobile Layout: Centered content */
            <div className="w-full space-y-8">
              {/* Mobile: Content section */}
              <div className={`text-center space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                animationDelay: '0.3s'
              }}>
                {/* Headline */}
                <div className="space-y-3">
                  <h1 className="text-4xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                    <span className="block">AI Solutions for</span>
                    <span className="block animate-fade-in glow-text" style={{
                      animationDelay: '0.6s'
                    }}><span className="text-blue-400">Manufacturing</span></span>
                  </h1>
                </div>
                
                {/* Subheading */}
                <div className="space-y-5 animate-fade-in" style={{
                  animationDelay: '0.9s'
                }}>
                  <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                    Optimize your manufacturing operations with AI-powered quality control, predictive maintenance, and supply chain optimization solutions that increase efficiency and reduce downtime.
                  </p>
                </div>
              </div>

              {/* Mobile: CTAs */}
              <div className="flex flex-col gap-5 animate-fade-in" style={{
                animationDelay: '1.2s'
              }}>
                <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full transform hover:glow-primary">
                    <span className="relative z-10">Book a Meeting</span>
                  </Button>
                </a>
                
                <Link to="/case-studies" className="inline-block group">
                  <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full text-white group-hover:border-blue-300 hover:glow-white">
                    <span className="relative z-10 text-zinc-950">View Portfolio & Case Studies</span>
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            /* Desktop Layout */
            <div className={`w-full items-center`}>
              
              {/* iPad Portrait & 968x2376 specific layout */}
              <div className="hidden md:block xl:hidden">
                <div className="w-full space-y-8">
                  {/* Content section for iPad portrait */}
                  <div className={`text-center space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                    animationDelay: '0.3s'
                  }}>
                    {/* Headline */}
                    <div className="space-y-3">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                        AI Solutions for <span style={{
                          animationDelay: '0.6s'
                        }} className="animate-fade-in glow-text text-blue-400">Manufacturing</span>
                      </h1>
                    </div>
                    
                    {/* Subheading */}
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">Optimize your manufacturing operations with AI-powered quality control, predictive maintenance, and supply chain optimization solutions that increase efficiency and reduce downtime.</p>
                    </div>
                    
                    {/* CTAs - iPad portrait */}
                    <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.2s'
                    }}>
                      <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                          <span className="relative z-10">Book a Meeting</span>
                        </Button>
                      </a>
                      
                      <Link to="/case-studies" className="inline-block group">
                        <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                          <span className="relative z-10 text-zinc-950">View Portfolio & Case Studies</span>
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Layout */}
              <div className="hidden xl:flex xl:justify-center xl:items-center w-full">
                
                {/* Centered Content (Desktop) */}
                <div className={`text-center space-y-10 max-w-4xl ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
                  {/* Headline */}
                  <div className="space-y-3">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                      AI Solutions for <span style={{
                        animationDelay: '0.6s'
                      }} className="animate-fade-in glow-text text-blue-400">Manufacturing</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Optimize your manufacturing operations with AI-powered quality control, predictive maintenance, and supply chain optimization solutions that increase efficiency and reduce downtime.
                    </p>
                  </div>
                  
                  {/* CTAs - Desktop */}
                  <div className="flex flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                    animationDelay: '1.2s'
                  }}>
                    <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                        <span className="relative z-10">Book a Meeting</span>
                      </Button>
                    </a>
                    
                    <Link to="/case-studies" className="inline-block group">
                      <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                        <span className="relative z-10 text-zinc-950">View Portfolio & Case Studies</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Key Solutions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Key AI Solutions for Manufacturing
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Predictive Analytics</h3>
                <p className="text-muted-foreground">
                  Predictive maintenance and demand forecasting to optimize operations and reduce unplanned downtime.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <CheckCircle className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Quality Assurance</h3>
                <p className="text-muted-foreground">
                  Automated quality control with computer vision and machine learning for defect detection.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Settings className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Process Optimization</h3>
                <p className="text-muted-foreground">
                  Continuous process improvement through AI-driven analysis and optimization recommendations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Benefits for Manufacturing Companies
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Reduced Downtime</h3>
                <p className="text-muted-foreground">
                  Predictive maintenance can reduce unplanned downtime by up to 50% and extend equipment life.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Improved Quality</h3>
                <p className="text-muted-foreground">
                  AI-powered quality control can detect defects with 99%+ accuracy, reducing waste and rework.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Cost Optimization</h3>
                <p className="text-muted-foreground">
                  Optimize resource utilization and supply chain management to reduce operational costs.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Competitive Advantage</h3>
                <p className="text-muted-foreground">
                  Data-driven insights enable faster decision-making and more agile response to market changes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Manufacturing;
