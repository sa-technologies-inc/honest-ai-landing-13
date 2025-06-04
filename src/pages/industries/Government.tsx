
import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, Bot, FileText, BarChart3 } from 'lucide-react';

const Government = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();
  
  const rotatingWords = ["transparent", "efficient", "secure", "accessible", "innovative", "compliant", "scalable", "reliable", "modernized", "streamlined"];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTextIndex(prev => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingWords.length]);

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <section id="government-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
        {/* Background with AI chip image and enhanced blue overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{
            backgroundImage: `url('/lovable-uploads/981aedf5-8cd9-4539-8c47-280bcd683c27.png')`
          }} />
          {/* Enhanced blue overlay for better content visibility */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/70 via-[#051836]/75 to-[#0a2851]/80"></div>
        </div>
        
        {/* Main Hero Content */}
        <div className="relative z-10 container mx-auto px-6 py-12 min-h-[calc(81vh-5rem)] flex items-center">
          {isMobile ? (
            /* Mobile Layout: Rotating text box at top, then content, then CTAs */
            <div className="w-full space-y-8">
              {/* Mobile: Rotating text box at the top */}
              <div className={`w-full flex justify-center ${isVisible ? 'animate-slide-down' : 'opacity-0'}`} style={{
                animationDelay: '0.3s'
              }}>
                <div className="relative w-full max-w-sm">
                  <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-2xl w-full relative overflow-hidden transform transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-3xl glow-box">
                    {/* Rotating text content */}
                    <div className="relative min-h-[100px] flex items-center justify-center px-2">
                      <div className="text-xl font-display font-bold text-white text-center leading-tight max-w-full">
                        <span className="block">Government solutions that are</span>
                        <div className="relative h-12 my-2 flex items-center justify-center">
                          {rotatingWords.map((word, index) => (
                            <span key={index} className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out whitespace-nowrap ${
                              currentTextIndex === index ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-4 scale-95'
                            }`}>
                              <span className="text-blue-300 animate-pulse-slow text-2xl">{word}</span>
                            </span>
                          ))}
                        </div>
                        <span className="block">serve citizens better</span>
                      </div>
                    </div>
                    
                    {/* Decorative elements */}
                    <div className="absolute -top-2 -right-2 w-3 h-3 bg-primary rounded-full animate-pulse transform transition-all duration-300 hover:scale-125"></div>
                    <div className="absolute -bottom-2 -left-2 w-5 h-5 border-2 border-primary rounded-full animate-pulse transform transition-all duration-300 hover:scale-125" style={{
                      animationDelay: '1s'
                    }}></div>
                    
                    {/* Subtle glow effect */}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
                  </div>
                </div>
              </div>

              {/* Mobile: Content section */}
              <div className={`text-center space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                animationDelay: '0.6s'
              }}>
                {/* Headline */}
                <div className="space-y-3">
                  <h1 className="text-4xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                    <span className="block">AI Solutions for</span>
                    <span className="block animate-fade-in glow-text" style={{
                      animationDelay: '0.9s'
                    }}><span className="text-blue-400">Government</span></span>
                  </h1>
                </div>
                
                {/* Subheading */}
                <div className="space-y-5 animate-fade-in" style={{
                  animationDelay: '1.2s'
                }}>
                  <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                    Modernize government services with AI-powered citizen service automation, document processing, and administrative efficiency solutions that improve public service delivery.
                  </p>
                </div>
              </div>

              {/* Mobile: CTAs at the bottom */}
              <div className="flex flex-col gap-5 animate-fade-in" style={{
                animationDelay: '1.8s'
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
              
              {/* iPad Portrait & 968x2376 specific layout - Rotating text box at top */}
              <div className="hidden md:block xl:hidden">
                <div className="w-full space-y-8">
                  {/* Rotating text box for iPad portrait */}
                  <div className={`w-full flex justify-center ${isVisible ? 'animate-slide-down' : 'opacity-0'}`} style={{
                    animationDelay: '0.3s'
                  }}>
                    <div className="relative w-full max-w-md">
                      <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-2xl w-full relative overflow-hidden transform transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-3xl glow-box">
                        {/* Rotating text content */}
                        <div className="relative min-h-[100px] flex items-center justify-center px-2">
                          <div className="text-2xl font-display font-bold text-white text-center leading-tight max-w-full">
                            <span className="block">Government solutions that are</span>
                            <div className="relative h-16 my-2 flex items-center justify-center">
                              {rotatingWords.map((word, index) => (
                                <span key={index} className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out whitespace-nowrap ${
                                  currentTextIndex === index ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-4 scale-95'
                                }`}>
                                  <span className="text-blue-300 animate-pulse-slow text-3xl">{word}</span>
                                </span>
                              ))}
                            </div>
                            <span className="block">serve citizens better</span>
                          </div>
                        </div>
                        
                        {/* Decorative elements */}
                        <div className="absolute -top-2 -right-2 w-3 h-3 bg-primary rounded-full animate-pulse transform transition-all duration-300 hover:scale-125"></div>
                        <div className="absolute -bottom-2 -left-2 w-5 h-5 border-2 border-primary rounded-full animate-pulse transform transition-all duration-300 hover:scale-125" style={{
                          animationDelay: '1s'
                        }}></div>
                        
                        {/* Subtle glow effect */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
                      </div>
                    </div>
                  </div>

                  {/* Content section for iPad portrait */}
                  <div className={`text-center space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                    animationDelay: '0.6s'
                  }}>
                    {/* Headline */}
                    <div className="space-y-3">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                        AI Solutions for <span style={{
                          animationDelay: '0.3s'
                        }} className="animate-fade-in glow-text text-blue-400">Government</span>
                      </h1>
                    </div>
                    
                    {/* Subheading */}
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">Modernize government services with AI-powered citizen service automation, document processing, and administrative efficiency solutions that improve public service delivery.</p>
                    </div>
                    
                    {/* CTAs - iPad portrait */}
                    <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.5s'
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

              {/* Original Desktop Layout */}
              <div className="hidden xl:grid grid-cols-5 gap-28 w-full items-center">
                
                {/* Left Side - Content + CTAs (Desktop) */}
                <div className={`text-left col-span-3 space-y-10 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
                  {/* Headline */}
                  <div className="space-y-3">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                      AI Solutions for <span style={{
                        animationDelay: '0.3s'
                      }} className="animate-fade-in glow-text text-blue-400">Government</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Modernize government services with AI-powered citizen service automation, document processing, and administrative efficiency solutions that improve public service delivery.
                    </p>
                  </div>
                  
                  {/* CTAs - Desktop */}
                  <div className="flex flex-row gap-5 pt-3 animate-fade-in" style={{
                    animationDelay: '1.5s'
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
                
                {/* Right Side - Floating Rotating Text Box (Desktop) */}
                <div className={`col-span-2 flex items-center justify-end pr-6`}>
                  <div className={`relative w-full max-w-md ${isVisible ? 'animate-slide-down' : 'opacity-0'}`} style={{
                    animationDelay: '1.8s'
                  }}>
                    {/* Floating animated container with rotating text */}
                    <div className="animate-float bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-6 md:p-12 shadow-2xl w-full relative overflow-hidden transform transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-3xl glow-box">
                      {/* Rotating text content */}
                      <div className="relative min-h-[100px] md:min-h-[120px] flex items-center justify-center px-2">
                        <div className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-white text-center leading-tight max-w-full">
                          <span className="block">Government solutions that are</span>
                          <div className="relative h-16 md:h-20 my-2 flex items-center justify-center">
                            {rotatingWords.map((word, index) => (
                              <span key={index} className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out whitespace-nowrap ${
                                currentTextIndex === index ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-4 scale-95'
                              }`}>
                                <span className="text-blue-300 animate-pulse-slow text-3xl md:text-4xl lg:text-5xl">{word}</span>
                              </span>
                            ))}
                          </div>
                          <span className="block">serve citizens better</span>
                        </div>
                      </div>
                      
                      {/* Decorative elements */}
                      <div className="absolute -top-2 -right-2 w-3 h-3 bg-primary rounded-full animate-pulse transform transition-all duration-300 hover:scale-125"></div>
                      <div className="absolute -bottom-2 -left-2 w-5 h-5 border-2 border-primary rounded-full animate-pulse transform transition-all duration-300 hover:scale-125" style={{
                        animationDelay: '1s'
                      }}></div>
                      
                      {/* Subtle glow effect */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/5 to-purple-500/5 opacity-0 transition-opacity duration-500 hover:opacity-100"></div>
                    </div>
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
              Key AI Solutions for Government
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Bot className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Public Service Bots</h3>
                <p className="text-muted-foreground">
                  24/7 automated citizen services for information, applications, and support across multiple channels.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <FileText className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Form Processing</h3>
                <p className="text-muted-foreground">
                  Automated processing of government forms, applications, and documents with intelligent data extraction.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <BarChart3 className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Data Analytics</h3>
                <p className="text-muted-foreground">
                  Advanced analytics for policy insights, resource optimization, and evidence-based decision making.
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
              Benefits for Government Agencies
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Improved Citizen Services</h3>
                <p className="text-muted-foreground">
                  Provide 24/7 access to government services and information, improving citizen satisfaction and engagement.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Cost Reduction</h3>
                <p className="text-muted-foreground">
                  Automate routine processes to reduce operational costs and reallocate resources to high-value activities.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Transparency & Accountability</h3>
                <p className="text-muted-foreground">
                  Data-driven insights and automated reporting improve transparency and evidence-based policy making.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Operational Efficiency</h3>
                <p className="text-muted-foreground">
                  Streamline administrative processes and reduce processing times for permits, applications, and services.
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

export default Government;
