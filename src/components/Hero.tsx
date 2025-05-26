import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();
  const rotatingTexts = ["What is genuine is what will last", "What's built with care is what will last", "What's designed to share is what will last", "What serves your pace is what will last", "What is honest is what will last"];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTextIndex(prev => (prev + 1) % rotatingTexts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [rotatingTexts.length]);

  return (
    <section className="relative min-h-[81vh] w-full overflow-hidden pt-20">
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
        <div className={`grid ${isMobile ? 'grid-cols-1 gap-12' : 'grid-cols-5 gap-28'} w-full items-center`}>
          
          {/* Left Side - Content + CTAs */}
          <div className={`${isMobile ? 'text-center col-span-1' : 'text-left col-span-3'} space-y-10 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
            {/* Headline - Consistent font size */}
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                Looking for an 
                <span className="text-blue-300 block mt-2 animate-fade-in glow-text" style={{
                  animationDelay: '0.3s'
                }}>AI development company</span>
                <span className="block mt-2 animate-fade-in" style={{
                  animationDelay: '0.6s'
                }}>that actually delivers what it promises?</span>
              </h1>
            </div>
            
            {/* Subheading */}
            <div className="space-y-5 animate-fade-in" style={{
              animationDelay: '0.9s'
            }}>
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                We design and develop production-ready custom AI solutions.
              </p>
            </div>
            
            {/* Supportive Statement */}
            <div className="bg-gradient-to-r from-blue-500/15 to-blue-400/10 backdrop-blur-sm border border-blue-400/25 rounded-xl p-6 shadow-lg transform transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-blue-400/15 animate-fade-in glow-box" style={{
              animationDelay: '1.2s'
            }}>
              <p className="text-base md:text-lg text-white font-medium leading-relaxed">
                <span className="text-blue-300 font-bold">No false promises. No marketing hype.</span> Just practical, transparent AI solutions built to your exact specifications with our <span className="text-blue-300 font-bold">guaranteed 4-week delivery timeline.</span>
              </p>
            </div>
            
            {/* CTAs */}
            <div className={`flex ${isMobile ? 'flex-col' : 'flex-row'} gap-5 pt-3 animate-fade-in`} style={{
              animationDelay: '1.5s'
            }}>
              <a href="https://outlook.office.com/bookwithme/user/ca9c5873b47d432993c5ec2306eef937%40satechglobal.us?anonymous" target="_blank" rel="noopener noreferrer" className="inline-block group">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                  <span className="relative z-10">Book a Meeting</span>
                </Button>
              </a>
              
              <Link to="/login" className="inline-block group">
                <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                  <span className="relative z-10 text-zinc-950">Client Login</span>
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Right Side - Floating Rotating Text Box */}
          <div className={`${isMobile ? 'col-span-1' : 'col-span-2'} flex items-center justify-end pr-6`}>
            <div className={`relative w-full max-w-md ${isVisible ? 'animate-slide-down' : 'opacity-0'}`} style={{
              animationDelay: '1.8s'
            }}>
              {/* Floating animated container with rotating text */}
              <div className="animate-float bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-6 md:p-12 shadow-2xl w-full relative overflow-hidden transform transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-3xl glow-box">
                {/* Rotating text content */}
                <div className="relative min-h-[100px] md:min-h-[120px] flex items-center justify-center px-2">
                  {rotatingTexts.map((text, index) => (
                    <div key={index} className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out px-2 ${currentTextIndex === index ? 'opacity-100 transform translate-y-0 scale-100' : 'opacity-0 transform translate-y-4 scale-95'}`}>
                      <p className="text-lg md:text-xl lg:text-2xl font-display font-bold text-white text-center leading-tight max-w-full transform transition-all duration-300 hover:scale-105">
                        {text.split(' ').map((word, wordIndex) => {
                          const isHighlightWord = /honest|genuine|care|share|pace/i.test(word);
                          return (
                            <span key={wordIndex} className={`${isHighlightWord ? 'text-blue-300 animate-pulse-slow' : ''} transition-colors duration-300`}>
                              {word}{wordIndex < text.split(' ').length - 1 ? ' ' : ''}
                            </span>
                          );
                        })}
                      </p>
                    </div>
                  ))}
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
    </section>
  );
};

export default Hero;
