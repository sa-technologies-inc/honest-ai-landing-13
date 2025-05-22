
import { Link as LinkIcon } from 'lucide-react';

const ShareAndEarn = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-display font-bold text-center mb-24">
          <span className="text-primary">Share</span> and <span className="text-primary">earn</span>
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Image section - now on the left with improved styling */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative w-full rounded-lg overflow-hidden">
              <div className="bg-gradient-to-tr from-primary/30 to-primary/5 p-6 rounded-2xl">
                <img 
                  src="/lovable-uploads/b339533c-f13b-4ad0-a4dd-f26d73317c8e.png" 
                  alt="Woman on phone enjoying the affiliate program" 
                  className="w-full h-[500px] object-cover rounded-xl shadow-lg transform hover:scale-[1.01] transition-all duration-500"
                />
              </div>
              
              {/* Share link badge - 40% on the image, 60% outside */}
              <div className="absolute top-1/3 right-0 transform translate-x-[60%] bg-white py-3 px-6 rounded-full shadow-lg flex items-center gap-3 animate-float">
                <LinkIcon className="h-5 w-5 text-primary" />
                <span className="text-primary font-medium">Share link</span>
              </div>
            </div>
          </div>
          
          {/* Content section - now on the right with improved design and more visual appeal using blue accents */}
          <div className="w-full lg:w-1/2 space-y-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
                <span className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary text-xl">1</span>
                </span>
                Earn on your own time
              </h3>
              <p className="text-muted-foreground text-lg pl-14">
                Promote whenever it's convenient for you. Just share your unique link when you post 
                and earn on every new customer you bring to Honest AI. Your schedule, your profits.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
                <span className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary text-xl">2</span>
                </span>
                Share more, earn more
              </h3>
              <p className="text-muted-foreground text-lg pl-14">
                Turn your love of Honest AI into easy earnings. With your affiliate link, 
                the more you share, the more you grow. Watch the rewards roll in.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <h3 className="text-2xl font-bold mb-4 text-gray-800 flex items-center">
                <span className="bg-primary/10 w-10 h-10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-primary text-xl">3</span>
                </span>
                Track your growth
              </h3>
              <p className="text-muted-foreground text-lg pl-14">
                Know exactly how much you're earning in real time. See insights into what's 
                driving your success so you can maximize your growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareAndEarn;
