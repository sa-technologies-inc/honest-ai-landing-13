import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';

const Hero = () => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();
  
  const rotatingWords = [
    "genuine",
    "built with care", 
    "designed to share",
    "honest",
    "transparent", 
    "reliable",
    "sustainable",
    "authentic",
    "thoughtful",
    "purposeful"
  ];

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setCurrentTextIndex(prev => (prev + 1) % rotatingWords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [rotatingWords.length]);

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
        {isMobile ? (
          /* Mobile Layout: Rotating text box at top, then content, then CTAs */
          <div className="w-full space-y-8">
            {/* Mobile: Rotating text box at the top - removed floating animation */}
            <div className={`w-full flex justify-center ${isVisible ? 'animate-slide-down' : 'opacity-0'}`} style={{
              animationDelay: '0.3s'
            }}>
              <div className="relative w-full max-w-sm">
                <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-2xl p-8 shadow-2xl w-full relative overflow-hidden transform transition-all duration-500 hover:bg-white/20 hover:scale-105 hover:shadow-3xl glow-box">
                  {/* Rotating text content */}
                  <div className="relative min-h-[100px] flex items-center justify-center px-2">
                    <div className="text-xl font-display font-bold text-white text-center leading-tight max-w-full">
                      <span className="block">What is</span>
                      <div className="relative h-12 my-2 flex items-center justify-center">
                        {rotatingWords.map((word, index) => (
                          <span
                            key={index}
                            className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out whitespace-nowrap ${
                              currentTextIndex === index 
                                ? 'opacity-100 transform translate-y-0 scale-100' 
                                : 'opacity-0 transform translate-y-4 scale-95'
                            }`}
                          >
                            <span className="text-blue-300 animate-pulse-slow text-2xl">{word}</span>
                          </span>
                        ))}
                      </div>
                      <span className="block">is what will last</span>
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
                  <span className="block">Welcome to</span>
                  <span className="block animate-fade-in glow-text text-blue-400" style={{ animationDelay: '0.9s' }}>Honest AI</span>
                </h1>
              </div>
              
              {/* Subheading */}
              <div className="space-y-5 animate-fade-in" style={{
                animationDelay: '1.2s'
              }}>
                <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                  No false promises. No marketing hype. Just honest AI solutions built to your specifications in 4 weeks, guaranteed.
                </p>
              </div>
              
              {/* Supportive Statement */}
              <div className="bg-gradient-to-r from-blue-500/15 to-blue-400/10 backdrop-blur-sm border border-blue-400/25 rounded-xl p-6 shadow-lg transform transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-blue-400/15 animate-fade-in glow-box" style={{
                animationDelay: '1.5s'
              }}>
                <p className="text-base text-white font-medium leading-relaxed">
                  For businesses with <span className="text-blue-300 font-bold">enterprise-grade security requirements.</span>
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
              
              <Link to="/login" className="inline-block group">
                <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full text-white group-hover:border-blue-300 hover:glow-white">
                  <span className="relative z-10 text-zinc-950">Client Login</span>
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
                          <span className="block">What is</span>
                          <div className="relative h-16 my-2 flex items-center justify-center">
                            {rotatingWords.map((word, index) => (
                              <span
                                key={index}
                                className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out whitespace-nowrap ${
                                  currentTextIndex === index 
                                    ? 'opacity-100 transform translate-y-0 scale-100' 
                                    : 'opacity-0 transform translate-y-4 scale-95'
                                }`}
                              >
                                <span className="text-blue-300 animate-pulse-slow text-3xl">{word}</span>
                              </span>
                            ))}
                          </div>
                          <span className="block">is what will last</span>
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
                    <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                      Welcome to <span style={{
                        animationDelay: '0.3s'
                      }} className="animate-fade-in glow-text text-blue-400">Honest AI</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      No false promises. No marketing hype. Just honest AI solutions built to your specifications in 4 weeks, guaranteed.
                    </p>
                  </div>
                  
                  {/* Supportive Statement */}
                  <div className="bg-gradient-to-r from-blue-500/15 to-blue-400/10 backdrop-blur-sm border border-blue-400/25 rounded-xl p-6 shadow-lg transform transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-blue-400/15 animate-fade-in glow-box" style={{
                    animationDelay: '1.2s'
                  }}>
                    <p className="text-base md:text-lg text-white font-medium leading-relaxed">
                      For businesses with <span className="text-blue-300 font-bold">enterprise-grade security requirements.</span>
                    </p>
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
                    
                    <Link to="/login" className="inline-block group">
                      <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                        <span className="relative z-10 text-zinc-950">Client Login</span>
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Original Desktop Layout - Keep existing layout unchanged for larger screens */}
            <div className="hidden xl:grid grid-cols-5 gap-28 w-full items-center">
              
              {/* Left Side - Content + CTAs (Desktop) */}
              <div className={`text-left col-span-3 space-y-10 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
                {/* Headline */}
                <div className="space-y-3">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                    Welcome to <span style={{
                      animationDelay: '0.3s'
                    }} className="animate-fade-in glow-text text-blue-400">Honest AI</span>
                  </h1>
                </div>
                
                {/* Subheading */}
                <div className="space-y-5 animate-fade-in" style={{
                  animationDelay: '0.9s'
                }}>
                  <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                    No false promises. No marketing hype. Just honest AI solutions built to your specifications in 4 weeks, guaranteed.
                  </p>
                </div>
                
                {/* Supportive Statement */}
                <div className="bg-gradient-to-r from-blue-500/15 to-blue-400/10 backdrop-blur-sm border border-blue-400/25 rounded-xl p-6 shadow-lg transform transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-blue-400/15 animate-fade-in glow-box" style={{
                  animationDelay: '1.2s'
                }}>
                  <p className="text-base md:text-lg text-white font-medium leading-relaxed">
                    For businesses with <span className="text-blue-300 font-bold">enterprise-grade security requirements.</span>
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
                  
                  <Link to="/login" className="inline-block group">
                    <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                      <span className="relative z-10 text-zinc-950">Client Login</span>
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
                        <span className="block">What is</span>
                        <div className="relative h-16 md:h-20 my-2 flex items-center justify-center">
                          {rotatingWords.map((word, index) => (
                            <span
                              key={index}
                              className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ease-in-out whitespace-nowrap ${
                                currentTextIndex === index 
                                  ? 'opacity-100 transform translate-y-0 scale-100' 
                                  : 'opacity-0 transform translate-y-4 scale-95'
                              }`}
                            >
                              <span className="text-blue-300 animate-pulse-slow text-3xl md:text-4xl lg:text-5xl">{word}</span>
                            </span>
                          ))}
                        </div>
                        <span className="block">is what will last</span>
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
  );
};

export default Hero;
