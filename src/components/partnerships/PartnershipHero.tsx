
import { Link as LinkIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';

const PartnershipHero = () => {
  const isMobile = useIsMobile();

  return (
    <section id="partnerships-hero" className="relative py-20 md:py-32 overflow-hidden bg-[#051836]">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="w-full md:w-1/2 space-y-6 md:space-y-8 animate-fade-in text-white">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold">
              Join the <span className="text-primary">Honest AI</span> Affiliate Program
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-6 md:mb-10 max-w-lg">
              Be a part of our Affiliate Marketing Program and earn a commission on every 
              new customer that uses your referral link.
            </p>
            
            <Button 
              onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary hover:bg-primary/90 text-white px-6 sm:px-8 py-4 sm:py-6 rounded-md text-base sm:text-lg h-auto w-full sm:w-auto"
            >
              Apply now
            </Button>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center mt-10 md:mt-0">
            <div className="relative w-full max-w-md md:max-w-xl">
              <div className="bg-gradient-to-tr from-primary/30 to-transparent p-4 sm:p-5 rounded-2xl">
                <img 
                  src="/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" 
                  alt="Man smiling while using a phone" 
                  className="rounded-xl w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover shadow-xl"
                />
              </div>
              
              {/* Updated Referral link badge - positioned differently for mobile */}
              <div className={`absolute ${isMobile ? 'top-0 right-0 translate-y-[-50%]' : 'top-1/4 right-0 translate-x-[80%]'} bg-white py-2 px-4 sm:py-3 sm:px-6 rounded-full shadow-lg flex items-center gap-2 sm:gap-3 animate-float`}>
                <LinkIcon className="h-4 w-4 sm:h-6 sm:w-6 text-primary" />
                <span className="text-primary text-sm sm:text-base font-medium">Referral link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipHero;
