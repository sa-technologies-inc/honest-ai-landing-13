import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, FileCheck, Users, BarChart3 } from 'lucide-react';

const Insurance = () => {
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
      <section id="insurance-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
        {/* Background with insurance-specific image and enhanced blue overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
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
                    }}><span className="text-blue-400">Insurance</span></span>
                  </h1>
                </div>
                
                {/* Subheading */}
                <div className="space-y-5 animate-fade-in" style={{
                  animationDelay: '0.9s'
                }}>
                  <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                    Streamline your insurance operations with AI-powered claims processing, risk evaluation, and automated underwriting solutions that reduce costs and improve customer satisfaction.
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
                        }} className="animate-fade-in glow-text text-blue-400">Insurance</span>
                      </h1>
                    </div>
                    
                    {/* Subheading */}
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">Streamline your insurance operations with AI-powered claims processing, risk evaluation, and automated underwriting solutions that reduce costs and improve customer satisfaction.</p>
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
                      }} className="animate-fade-in glow-text text-blue-400">Insurance</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Streamline your insurance operations with AI-powered claims processing, risk evaluation, and automated underwriting solutions that reduce costs and improve customer satisfaction.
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
              Key AI Solutions for Insurance
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <FileCheck className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Claims Automation</h3>
                <p className="text-muted-foreground">
                  Automated claims processing with document analysis, fraud detection, and instant approvals.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <BarChart3 className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Risk Analysis</h3>
                <p className="text-muted-foreground">
                  Advanced risk modeling and assessment for more accurate pricing and underwriting decisions.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Users className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Customer Onboarding</h3>
                <p className="text-muted-foreground">
                  Streamlined digital onboarding with automated document verification and policy setup.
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
              Benefits for Insurance Companies
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Faster Claims Processing</h3>
                <p className="text-muted-foreground">
                  Reduce claims processing time from days to minutes with automated document analysis and decision-making.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Fraud Prevention</h3>
                <p className="text-muted-foreground">
                  AI-powered fraud detection can identify suspicious patterns and reduce fraudulent claims by up to 40%.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Improved Accuracy</h3>
                <p className="text-muted-foreground">
                  More accurate risk assessment and pricing leading to better profitability and competitive advantage.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Enhanced Customer Experience</h3>
                <p className="text-muted-foreground">
                  Faster onboarding and claims processing improve customer satisfaction and retention rates.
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

export default Insurance;
