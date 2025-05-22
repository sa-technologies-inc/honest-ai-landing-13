
import { Check, Link as LinkIcon } from 'lucide-react';

const AffiliateSteps = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-primary/5 to-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-display font-bold text-center mb-16">
          How to become an <span className="text-primary">Affiliate Partner</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {/* Apply Card - Enhanced with blue accents and better styling */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-primary/10">
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-10"></div>
              <img 
                src="/lovable-uploads/68420ef7-c040-476f-94ae-6bda27a2e89f.png" 
                alt="Application form fields" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 z-20 p-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-xl font-bold">1</span>
                </div>
              </div>
            </div>
            <div className="p-8 text-center bg-gradient-to-b from-white to-primary/5">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Apply</h3>
              <p className="text-muted-foreground mb-6">
                Share some basic information, we'll review your application and get in touch if you're the right fit.
              </p>
              <ul className="space-y-3 text-left mb-4">
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  <span>Quick application process</span>
                </li>
                <li className="flex items-center">
                  <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  <span>No complex requirements</span>
                </li>
              </ul>
            </div>
          </div>
          
          {/* Promote Card - Enhanced with blue accents */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-primary/10">
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-10"></div>
              <img 
                src="/lovable-uploads/2d2a4ec1-1505-402c-8b66-01a9f97f6d8d.png" 
                alt="Referral link visualization" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 z-20 p-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-xl font-bold">2</span>
                </div>
              </div>
            </div>
            <div className="p-8 text-center bg-gradient-to-b from-white to-primary/5">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Promote</h3>
              <p className="text-muted-foreground mb-6">
                If you're approved, you'll get a unique link you can share with your audience on social media, your website, or via email.
              </p>
              <div className="bg-gradient-to-r from-primary/10 to-primary/30 p-4 px-6 rounded-full inline-flex items-center gap-3 mx-auto">
                <LinkIcon className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium text-gray-800">Your Referral Link</span>
              </div>
            </div>
          </div>
          
          {/* Earn Card - Enhanced with blue accents */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-primary/10">
            <div className="relative h-64 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent z-10"></div>
              <img 
                src="/lovable-uploads/074a8ca0-9daa-443b-ae3b-e9b6e720b561.png" 
                alt="Friends celebrating successful referral" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 z-20 p-6">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-xl font-bold">3</span>
                </div>
              </div>
            </div>
            <div className="p-8 text-center bg-gradient-to-b from-white to-primary/5">
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Earn</h3>
              <p className="text-muted-foreground mb-6">
                You'll earn 10% recurring commission for every new customer you bring to Honest AI for their first three months.
              </p>
              <div className="bg-primary/10 text-primary p-3 px-5 rounded-full inline-flex items-center gap-2 mx-auto border border-primary/20">
                <span className="font-medium">Referral accepted!</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AffiliateSteps;
