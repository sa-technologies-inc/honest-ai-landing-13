
import { Clock, Shield, FileCheck, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const isMobile = useIsMobile();
  
  const rotatingTexts = [
    "What is genuine is what will last",
    "What's built with care is what will last", 
    "What's designed to share is what will last",
    "What serves your pace is what will last",
    "What is honest is what will last"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex(prev => (prev + 1) % rotatingTexts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [rotatingTexts.length]);

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden">
      {/* Background with subtle tech pattern and gradient overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80')`
        }} />
        <div className="absolute inset-0 bg-gradient-to-br from-[#051836] via-[#051836]/95 to-[#0a2851]/90"></div>
      </div>
      
      {/* Main Hero Content */}
      <div className="relative z-10 container mx-auto px-6 py-16 min-h-[75vh] flex items-center">
        <div className={`grid ${isMobile ? 'grid-cols-1 gap-16' : 'grid-cols-5 gap-20'} w-full items-center`}>
          
          {/* Left Side - Content + CTAs */}
          <div className={`${isMobile ? 'text-center col-span-1' : 'text-left col-span-2'} space-y-6`}>
            {/* Headline - Single Line */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight whitespace-nowrap">
              Welcome to <span className="text-primary">Honest AI</span>
            </h1>
            
            {/* Subheading */}
            <div className="space-y-4">
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                Looking for an AI development company that actually delivers what it promises?
              </p>
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed">
                We design and develop production-ready custom AI solutions.
              </p>
            </div>
            
            {/* Supportive Statement */}
            <div className="bg-gradient-to-r from-primary/20 to-primary/10 backdrop-blur-sm border border-primary/30 rounded-xl p-6 shadow-lg">
              <p className="text-lg md:text-xl text-white font-medium leading-relaxed">
                <span className="text-primary font-bold">Skip the false promises and marketing hype.</span> Get practical, transparent AI solutions built to your exact specifications with our <span className="text-primary font-bold">guaranteed 4-week delivery timeline.</span>
              </p>
            </div>
            
            {/* CTAs */}
            <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-4 pt-4`}>
              <a href="https://outlook.office.com/bookwithme/user/ca9c5873b47d432993c5ec2306eef937%40satechglobal.us?anonymous" target="_blank" rel="noopener noreferrer" className="inline-block">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto">
                  Book a Meeting
                </Button>
              </a>
              
              <Link to="/login" className="inline-block">
                <Button variant="outline" size="lg" className="border-white hover:bg-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg w-full sm:w-auto text-zinc-950">
                  Client Login
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Right Side - Floating Rotating Text Box */}
          <div className={`${isMobile ? 'col-span-1' : 'col-span-3'} flex items-center justify-end pr-8`}>
            <div className="relative w-full max-w-lg">
              {/* Floating animated container with rotating text - reduced width by 20% */}
              <div className="animate-float bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-8 md:p-16 shadow-2xl w-full relative overflow-hidden">
                {/* Rotating text content */}
                <div className="relative min-h-[120px] md:min-h-[140px] flex items-center justify-center px-2">
                  {rotatingTexts.map((text, index) => (
                    <div 
                      key={index} 
                      className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out px-2 ${
                        currentTextIndex === index 
                          ? 'opacity-100 transform translate-y-0' 
                          : 'opacity-0 transform translate-y-4'
                      }`}
                    >
                      <p className="text-xl md:text-2xl lg:text-3xl font-display font-bold text-white text-center leading-tight max-w-full">
                        {text.split(' ').map((word, wordIndex) => {
                          const isHighlightWord = /honest|genuine|care|share|pace/i.test(word);
                          return (
                            <span 
                              key={wordIndex} 
                              className={isHighlightWord ? 'text-blue-300' : ''}
                            >
                              {word}{wordIndex < text.split(' ').length - 1 ? ' ' : ''}
                            </span>
                          );
                        })}
                      </p>
                    </div>
                  ))}
                </div>
                
                {/* Decorative elements */}
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-primary rounded-full animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-2 border-primary rounded-full animate-pulse" style={{
                  animationDelay: '1s'
                }}></div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
      
      {/* Key Benefits Section - More subtle and visually pleasing */}
      <div className="bg-gradient-to-r from-slate-50 to-blue-50/30 py-4 border-t border-gray-100/50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-lg border border-gray-200/60 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-102 transition-all duration-300 hover:shadow-md hover:bg-white/80">
              <Clock className="h-7 w-7 text-primary mb-3 opacity-80" />
              <h3 className="mb-1 text-2xl font-bold text-gray-700">4-Week Delivery</h3>
              <p className="text-sm text-gray-500">Guaranteed timeline</p>
            </div>
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-lg border border-gray-200/60 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-102 transition-all duration-300 hover:shadow-md hover:bg-white/80" style={{
              animationDelay: "100ms"
            }}>
              <Shield className="h-7 w-7 text-primary mb-3 opacity-80" />
              <h3 className="mb-1 text-2xl font-bold text-gray-700">Enterprise Grade</h3>
              <p className="text-sm text-gray-500">Rigorous security</p>
            </div>
            <div className="bg-white/70 backdrop-blur-sm p-6 rounded-lg border border-gray-200/60 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-102 transition-all duration-300 hover:shadow-md hover:bg-white/80" style={{
              animationDelay: "200ms"
            }}>
              <FileCheck className="h-7 w-7 text-primary mb-3 opacity-80" />
              <h3 className="mb-1 text-2xl font-bold text-gray-700">Custom Solutions</h3>
              <p className="text-sm text-gray-500">Built for your needs</p>
            </div>
            <div className="bg-gradient-to-br from-primary/90 to-primary backdrop-blur-sm p-6 rounded-lg border border-primary/40 shadow-md flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300 hover:shadow-lg" style={{
              animationDelay: "300ms"
            }}>
              <MessageSquare className="h-7 w-7 text-white mb-3" />
              <h3 className="mb-1 text-2xl font-bold text-white">No-BS Approach</h3>
              <p className="text-sm text-blue-100">Clear communication & feedback</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
