
import { Link as LinkIcon, CheckCircle, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';

const ShareAndEarn = () => {
  const isMobile = useIsMobile();
  
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-center mb-16 md:mb-24">
          About the <span className="text-primary">SA Technologies</span> Partner Program
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-12 md:gap-16 items-center">
          {/* Image section - on the left with improved styling */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative w-full rounded-lg overflow-hidden">
              <div className="bg-gradient-to-tr from-primary/30 to-primary/5 p-4 md:p-6 rounded-2xl">
                <img 
                  src="/lovable-uploads/864c8952-d9e5-47ad-a312-b43171a05398.png" 
                  alt="Woman smiling while using a phone, representing SA Technologies partnership opportunities" 
                  className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover rounded-xl shadow-lg transform hover:scale-[1.01] transition-all duration-500"
                />
              </div>
              
              {/* Partner link badge - responsive positioning */}
              <div className={`absolute ${isMobile ? 'top-1/3 right-0 transform translate-x-[40%]' : 'top-1/3 right-0 transform translate-x-[60%]'} bg-white py-2 md:py-3 px-4 md:px-6 rounded-full shadow-lg flex items-center gap-2 md:gap-3 animate-float`}>
                <LinkIcon className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                <span className="text-primary text-sm md:text-base font-medium">Partner link</span>
              </div>
            </div>
          </div>
          
          {/* Content section - enhanced with interactive elements and better visual appeal */}
          <div className="w-full lg:w-1/2 space-y-6 md:space-y-8">
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mr-0 sm:mr-4 flex-shrink-0 mb-4 sm:mb-0">
                  <CheckCircle className="text-primary h-6 w-6 md:h-7 md:w-7" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                    AI-Powered Offshore Excellence
                  </h3>
                  <p className="text-muted-foreground text-base md:text-lg">
                    SA Technologies' partnership program empowers you with access to AI-powered offshore delivery excellence, 
                    and deep domain expertise - helping you create greater value for your clients and expand your own service potential.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mr-0 sm:mr-4 flex-shrink-0 mb-4 sm:mb-0">
                  <TrendingUp className="text-primary h-6 w-6 md:h-7 md:w-7" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                    Scale with Confidence
                  </h3>
                  <p className="text-muted-foreground text-base md:text-lg">
                    Help your clients achieve efficient and cost-effective scaling through our dedicated offshore engineering teams 
                    and intelligent automation solutions that deliver measurable results.
                  </p>
                </div>
              </div>
              
              <div className="mt-4 pl-0 sm:pl-[4.5rem]">
                <div className="grid grid-cols-5 gap-1 items-center">
                  <div className="h-2 bg-primary/20 rounded"></div>
                  <div className="h-3 bg-primary/30 rounded"></div>
                  <div className="h-4 bg-primary/50 rounded"></div>
                  <div className="h-5 bg-primary/70 rounded"></div>
                  <div className="h-6 bg-primary rounded"></div>
                </div>
                <p className="text-xs mt-2 text-center text-muted-foreground">Scaling excellence through offshore delivery!</p>
              </div>
            </div>
            
            {/* Apply Now CTA */}
            <div className="text-center pt-4">
              <a href="https://honestai.tolt.io/login" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full px-8">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareAndEarn;
