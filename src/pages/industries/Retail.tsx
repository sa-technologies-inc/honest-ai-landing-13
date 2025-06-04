import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShoppingCart, Bot, TrendingUp, Target } from 'lucide-react';

const Retail = () => {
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
      <section id="retail-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
        {/* Background with retail-specific image and enhanced blue overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')`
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
                    }}><span className="text-blue-400">Retail</span></span>
                  </h1>
                </div>
                
                {/* Subheading */}
                <div className="space-y-5 animate-fade-in" style={{
                  animationDelay: '0.9s'
                }}>
                  <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                    Transform your retail operations with AI-powered customer service automation, inventory optimization, and personalized shopping experiences that drive revenue and customer satisfaction.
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
                        }} className="animate-fade-in glow-text text-blue-400">Retail</span>
                      </h1>
                    </div>
                    
                    {/* Subheading */}
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">Transform your retail operations with AI-powered customer service automation, inventory optimization, and personalized shopping experiences that drive revenue and customer satisfaction.</p>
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
                      }} className="animate-fade-in glow-text text-blue-400">Retail</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Transform your retail operations with AI-powered customer service automation, inventory optimization, and personalized shopping experiences that drive revenue and customer satisfaction.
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
              Key AI Solutions for Retail
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Bot className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">AI Chatbots</h3>
                <p className="text-muted-foreground">
                  24/7 customer support automation with intelligent product recommendations and order assistance.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Demand Forecasting</h3>
                <p className="text-muted-foreground">
                  Predictive analytics to optimize inventory levels and reduce stockouts or overstock situations.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Target className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Recommendation Engines</h3>
                <p className="text-muted-foreground">
                  Personalized product suggestions that increase average order value and customer engagement.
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
              Benefits for Retail Businesses
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Increased Revenue</h3>
                <p className="text-muted-foreground">
                  AI-powered personalization and inventory optimization can increase sales by 15-25% while reducing operational costs.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Enhanced Customer Experience</h3>
                <p className="text-muted-foreground">
                  Provide instant, personalized support and recommendations that keep customers engaged and satisfied.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Operational Efficiency</h3>
                <p className="text-muted-foreground">
                  Automate routine tasks and optimize inventory management to reduce costs and improve margins.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Data-Driven Insights</h3>
                <p className="text-muted-foreground">
                  Make informed decisions with AI-powered analytics and predictive modeling capabilities.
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

export default Retail;
