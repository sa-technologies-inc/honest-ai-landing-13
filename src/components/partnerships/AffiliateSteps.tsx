
import { Check, Link as LinkIcon } from 'lucide-react';

const AffiliateSteps = () => {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-primary/5 to-white">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-center mb-8 sm:mb-12 md:mb-16">
          How to become an <span className="text-primary">Affiliate Partner</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10 max-w-6xl mx-auto">
          {/* Apply Card - Enhanced styling with light blue background */}
          <div className="bg-blue-50/80 rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-primary/10">
            <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
              <div className="absolute inset-0 bg-black/20 z-10"></div>
              <img 
                src="/lovable-uploads/68420ef7-c040-476f-94ae-6bda27a2e89f.png" 
                alt="Application form fields" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 z-20 p-4 sm:p-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">1</span>
                </div>
              </div>
            </div>
            <div className="p-5 sm:p-8 text-center">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">Apply</h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
                Share some basic information, we'll review your application and get in touch if you're the right fit.
              </p>
              <ul className="space-y-2 sm:space-y-3 text-left mb-3 sm:mb-4 text-sm sm:text-base">
                <li className="flex items-center">
                  <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 sm:mr-3 flex-shrink-0" />
                  <span>Quick application process</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-2 sm:mr-3 flex-shrink-0" />
                  <span>No complex requirements</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Promote Card - Enhanced styling with light blue background */}
          <div className="bg-blue-50/80 rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-primary/10">
            <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
              <div className="absolute inset-0 bg-black/20 z-10"></div>
              <img 
                src="/lovable-uploads/2d2a4ec1-1505-402c-8b66-01a9f97f6d8d.png" 
                alt="Referral link visualization" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 z-20 p-4 sm:p-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">2</span>
                </div>
              </div>
            </div>
            <div className="p-5 sm:p-8 text-center">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">Promote</h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
                If you're approved, you'll get a unique link you can share with your audience on social media, your website, or via email.
              </p>
              <div className="bg-primary/10 py-2 px-4 sm:py-4 sm:px-6 rounded-full inline-flex items-center gap-2 sm:gap-3 mx-auto">
                <LinkIcon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <span className="text-xs sm:text-sm font-medium text-gray-800">Your Referral Link</span>
              </div>
            </div>
          </div>
          
          {/* Earn Card - Enhanced styling with light blue background */}
          <div className="bg-blue-50/80 rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-primary/10">
            <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
              <div className="absolute inset-0 bg-black/20 z-10"></div>
              <img 
                src="/lovable-uploads/074a8ca0-9daa-443b-ae3b-e9b6e720b561.png" 
                alt="Friends celebrating successful referral" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 z-20 p-4 sm:p-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">3</span>
                </div>
              </div>
            </div>
            <div className="p-5 sm:p-8 text-center">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-gray-800">Earn</h3>
              <p className="text-muted-foreground mb-4 sm:mb-6 text-sm sm:text-base">
                You'll earn 10% recurring commission for every new customer you bring to Honest AI for their first three months.
              </p>
              <div className="bg-primary/10 text-primary py-2 px-3 sm:py-3 sm:px-5 rounded-full inline-flex items-center gap-1 sm:gap-2 mx-auto border border-primary/20">
                <span className="text-xs sm:text-sm font-medium">Referral accepted!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AffiliateSteps;
