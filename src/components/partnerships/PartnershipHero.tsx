
import { Link as LinkIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';

const PartnershipHero = () => {
  const isMobile = useIsMobile();
  
  return (
    <section className="relative py-16 md:py-24 overflow-hidden bg-[#051836]">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="w-full md:w-[65%] space-y-6 md:space-y-8 animate-fade-in text-white mt-8 md:mt-0">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight">
              Bring AI-powered <span className="text-primary">GCCs</span> to your clients while <span className="text-primary">scaling your own impact</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-8 md:mb-12 max-w-lg">
              Join our Partner Program and help companies scale with offshore delivery excellence.
            </p>
            
            <a href="https://honestai.tolt.io/login" target="_blank" rel="noopener noreferrer">
              <Button className="bg-primary hover:bg-primary/90 text-white px-6 md:px-8 py-5 rounded-md text-base md:text-lg h-auto md:py-[24px] my-[40px]">
                Join our Partner Program
              </Button>
            </a>
          </div>
          
          <div className="w-full md:w-[35%] flex justify-center mt-8 md:mt-0">
            <div className="relative w-full max-w-md md:max-w-xl">
              <div className="bg-gradient-to-tr from-primary/30 to-transparent p-4 md:p-5 rounded-2xl">
                <img 
                  src="/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" 
                  alt="Professional man smiling while using smartphone, representing partnership opportunities with SA Technologies" 
                  className="rounded-xl w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover shadow-xl" 
                />
              </div>
              
              {/* Responsive badge positioning */}
              <div className={`absolute ${isMobile ? 'top-1/3 right-0 transform translate-x-[60%]' : 'top-1/4 right-0 transform translate-x-[80%]'} bg-white py-2 md:py-3 px-4 md:px-6 rounded-full shadow-lg flex items-center gap-2 md:gap-3 animate-float`}>
                <LinkIcon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                <span className="text-primary text-sm md:text-base font-medium">Partner link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipHero;
