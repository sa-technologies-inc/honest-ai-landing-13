
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';
import { useNavigate } from 'react-router-dom';

const SolutionsHero = () => {
  const isMobile = useIsMobile();
  const navigate = useNavigate();

  const handleExploreUseCases = () => {
    navigate('/case-studies');
  };

  const handleTalkToExpert = () => {
    window.open('https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/', '_blank');
  };

  return (
    <section className="relative py-20 md:py-32 overflow-hidden bg-[#051836]">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="w-full md:w-1/2 space-y-6 md:space-y-8 animate-fade-in text-white">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold leading-tight">
              AI Solutions Built to <span className="text-primary">Solve,</span><br />
              Not Just Impress
            </h1>
            
            <p className="text-lg md:text-xl text-gray-300 mb-6 md:mb-10 max-w-lg">
              From automating back-office workflows to powering intelligent interfaces, 
              Honest AI delivers practical, production-ready agents tailored to your real-world needs.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleExploreUseCases}
                className="bg-primary hover:bg-primary/90 text-white px-6 md:px-8 py-5 md:py-6 rounded-md text-base md:text-lg h-auto"
              >
                Explore Use Cases
              </Button>
              <Button 
                variant="outline" 
                onClick={handleTalkToExpert}
                className="border-white hover:bg-white px-6 md:px-8 py-5 md:py-6 rounded-md text-base md:text-lg h-auto text-zinc-950"
              >
                Talk to an Expert
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center mt-8 md:mt-0">
            <div className="relative w-full max-w-md md:max-w-xl">
              <div className="bg-gradient-to-tr from-primary/30 to-transparent p-4 md:p-5 rounded-2xl">
                <img 
                  src="/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png" 
                  alt="AI solutions and automation technology - modern interface showing intelligent systems and data processing workflows" 
                  className="rounded-xl w-full h-[300px] sm:h-[400px] md:h-[600px] object-cover shadow-xl" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsHero;
