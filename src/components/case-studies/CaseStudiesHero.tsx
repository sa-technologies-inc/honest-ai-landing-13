
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, TrendingUp } from 'lucide-react';

const CaseStudiesHero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden pt-20">
      {/* Background with AI chip image and enhanced blue overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{
          backgroundImage: `url('/lovable-uploads/981aedf5-8cd9-4539-8c47-280bcd683c27.png')`
        }} />
        {/* Enhanced blue overlay for better content visibility */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/70 via-[#051836]/75 to-[#0a2851]/80"></div>
      </div>
      
      {/* Main Hero Content */}
      <div className="relative z-10 container mx-auto px-6 py-12 min-h-[calc(70vh-5rem)] flex items-center">
        <div className="text-center w-full space-y-8">
          
          {/* Headline */}
          <div className={`space-y-4 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`}>
            <div className="flex items-center justify-center gap-2 mb-4">
              <BookOpen className="h-8 w-8 text-blue-400" />
              <span className="text-blue-400 text-lg font-medium">Case Studies</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
              Real Solutions,{" "}
              <span className="text-blue-400 glow-text">Real Results</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium max-w-3xl mx-auto transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
              Discover how we've helped businesses transform with honest AI solutions. 
              From concept to deployment in 4 weeks, guaranteed.
            </p>
          </div>
          
          {/* Stats Preview */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform transition-all duration-500 hover:bg-white/15 hover:scale-105">
              <div className="text-3xl font-bold text-blue-400 mb-2">50+</div>
              <div className="text-white text-sm">Successful Projects</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform transition-all duration-500 hover:bg-white/15 hover:scale-105">
              <div className="text-3xl font-bold text-blue-400 mb-2">4 Weeks</div>
              <div className="text-white text-sm">Average Delivery</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 transform transition-all duration-500 hover:bg-white/15 hover:scale-105">
              <div className="text-3xl font-bold text-blue-400 mb-2">98%</div>
              <div className="text-white text-sm">Client Satisfaction</div>
            </div>
          </div>
          
          {/* CTA */}
          <div className={`pt-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
            <a href="https://outlook.office.com/bookwithme/user/ca9c5873b47d432993c5ec2306eef937%40satechglobal.us?anonymous" target="_blank" rel="noopener noreferrer" className="inline-block group">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 transform hover:glow-primary">
                <span className="relative z-10 flex items-center gap-2">
                  Start Your Success Story
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Button>
            </a>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesHero;
