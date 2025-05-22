
import { Link as LinkIcon } from 'lucide-react';
import { Button } from "@/components/ui/button";

const PartnershipHero = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-[#111827]">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="w-full md:w-1/2 space-y-8 animate-fade-in text-white">
            <h1 className="text-6xl md:text-7xl font-display font-bold">
              Join the <br /><span className="text-primary">Honest AI</span> <br />
              Affiliate Program
            </h1>
            
            <p className="text-xl text-gray-300 mb-10 max-w-lg">
              Be a part of our Affiliate Marketing Program and earn a commission on every 
              new customer that uses your referral link.
            </p>
            
            <Button 
              onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-md text-lg h-auto"
            >
              Apply now
            </Button>
          </div>
          
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-xl">
              <div className="bg-gradient-to-tr from-primary/30 to-transparent p-5 rounded-2xl">
                <img 
                  src="/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" 
                  alt="Man smiling while using a phone" 
                  className="rounded-xl w-full h-[600px] object-cover shadow-xl"
                />
              </div>
              
              {/* Updated Referral link badge - positioned to be 20% on the image, 80% outside */}
              <div className="absolute top-1/4 right-0 transform translate-x-[80%] bg-white py-3 px-6 rounded-full shadow-lg flex items-center gap-3 animate-float">
                <LinkIcon className="h-6 w-6 text-primary" />
                <span className="text-primary font-medium">Referral link</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnershipHero;
