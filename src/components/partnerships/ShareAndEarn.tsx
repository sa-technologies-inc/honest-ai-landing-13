
import { Link as LinkIcon, CheckCircle, Star, TrendingUp } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const ShareAndEarn = () => {
  const isMobile = useIsMobile();
  
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-center mb-12 sm:mb-16 md:mb-24">
          <span className="text-primary">Share</span> and <span className="text-primary">earn</span>
        </h2>
        
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          {/* Image section - now on the left with improved styling */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative w-full rounded-lg overflow-hidden">
              <div className="bg-gradient-to-tr from-primary/30 to-primary/5 p-3 sm:p-4 md:p-6 rounded-2xl">
                <img 
                  src="/lovable-uploads/864c8952-d9e5-47ad-a312-b43171a05398.png" 
                  alt="Woman smiling while using a phone" 
                  className="w-full h-[300px] sm:h-[400px] md:h-[500px] object-cover rounded-xl shadow-lg transform hover:scale-[1.01] transition-all duration-500"
                />
              </div>
              
              {/* Share link badge - positioned differently for mobile */}
              <div className={`absolute ${isMobile ? 'top-1/2 right-0' : 'top-1/3 right-0 transform translate-x-[60%]'} bg-white py-2 px-4 sm:py-3 sm:px-6 rounded-full shadow-lg flex items-center gap-2 sm:gap-3 animate-float`}>
                <LinkIcon className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <span className="text-primary text-sm sm:text-base font-medium">Share link</span>
              </div>
            </div>
          </div>
          
          {/* Content section - enhanced with interactive elements and better visual appeal */}
          <div className="w-full lg:w-1/2 space-y-6 sm:space-y-8">
            <div className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-primary/10 w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mr-2 sm:mr-4 flex-shrink-0">
                  <CheckCircle className="text-primary h-5 w-5 sm:h-7 sm:w-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-800">
                    Earn on your own time
                  </h3>
                  <p className="text-muted-foreground text-base sm:text-lg">
                    Promote whenever it's convenient for you. Just share your unique link when you post 
                    and earn on every new customer you bring to Honest AI. Your schedule, your profits.
                  </p>
                </div>
              </div>
              
              <div className="mt-3 sm:mt-4 pl-[3rem] sm:pl-[4.5rem]">
                <div className="bg-primary/5 rounded-lg p-2 sm:p-3 border-l-4 border-primary">
                  <p className="text-xs sm:text-sm font-medium">
                    <span className="text-primary font-bold">Pro tip:</span> Share during peak hours for maximum visibility!
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-primary/10 w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mr-2 sm:mr-4 flex-shrink-0">
                  <TrendingUp className="text-primary h-5 w-5 sm:h-7 sm:w-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-800">
                    Share more, earn more
                  </h3>
                  <p className="text-muted-foreground text-base sm:text-lg">
                    Turn your love of Honest AI into easy earnings. With your affiliate link, 
                    the more you share, the more you grow. Watch the rewards roll in.
                  </p>
                </div>
              </div>
              
              <div className="mt-3 sm:mt-4 pl-[3rem] sm:pl-[4.5rem]">
                <div className="grid grid-cols-5 gap-1 items-center">
                  <div className="h-1 sm:h-2 bg-primary/20 rounded"></div>
                  <div className="h-2 sm:h-3 bg-primary/30 rounded"></div>
                  <div className="h-3 sm:h-4 bg-primary/50 rounded"></div>
                  <div className="h-4 sm:h-5 bg-primary/70 rounded"></div>
                  <div className="h-5 sm:h-6 bg-primary rounded"></div>
                </div>
                <p className="text-xs mt-1 sm:mt-2 text-center text-muted-foreground">Your earnings potential grows with each share!</p>
              </div>
            </div>
            
            <div className="bg-white p-5 sm:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="bg-primary/10 w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center mr-2 sm:mr-4 flex-shrink-0">
                  <Star className="text-primary h-5 w-5 sm:h-7 sm:w-7" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-4 text-gray-800">
                    Track your growth
                  </h3>
                  <p className="text-muted-foreground text-base sm:text-lg">
                    Know exactly how much you're earning in real time. See insights into what's 
                    driving your success so you can maximize your growth.
                  </p>
                </div>
              </div>
              
              <div className="mt-3 sm:mt-4 pl-[3rem] sm:pl-[4.5rem]">
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
                  <div className="w-full flex-1 bg-gray-100 h-12 rounded-md p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-medium">Total clicks</span>
                    <span className="font-bold text-primary">1,428</span>
                  </div>
                  <div className="w-full flex-1 bg-gray-100 h-12 rounded-md p-3 flex items-center justify-between">
                    <span className="text-xs sm:text-sm font-medium">Conversions</span>
                    <span className="font-bold text-primary">152</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShareAndEarn;
