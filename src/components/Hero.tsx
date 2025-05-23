
import { Clock, Shield, FileCheck, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useIsMobile } from "@/hooks/use-mobile";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const isMobile = useIsMobile();
  
  const heroSlides = [
    {
      id: 1,
      text: "What is <span class='text-blue-300'>genuine</span> is what will last",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=80"
    },
    {
      id: 2,
      text: "What's <span class='text-blue-300'>built with care</span> is what will last",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1920&q=80"
    },
    {
      id: 3,
      text: "What's <span class='text-blue-300'>designed to share</span> is what will last",
      image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1920&q=80"
    },
    {
      id: 4,
      text: "What <span class='text-blue-300'>serves your pace</span> is what will last",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?auto=format&fit=crop&w=1920&q=80"
    },
    {
      id: 5,
      text: "What is <span class='text-blue-300'>honest</span> is what will last",
      image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1920&q=80"
    }
  ];
  
  useEffect(() => {
    // Set up automatic rotation every 4 seconds
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);
    
    // Cleanup function
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  return (
    <section className="relative min-h-[66vh] w-full overflow-hidden">
      {/* Carousel implementation */}
      <Carousel
        className="w-full h-full"
        opts={{
          align: "start",
          loop: true,
        }}
        setApi={(api) => {
          if (api) {
            api.on("select", () => {
              const selectedIndex = api.selectedScrollSnap();
              setCurrentSlide(selectedIndex);
            });
            // Move to the current slide when it changes from the automatic rotation
            if (api.selectedScrollSnap() !== currentSlide) {
              api.scrollTo(currentSlide);
            }
          }
        }}
      >
        <CarouselContent className="h-full">
          {heroSlides.map((slide) => (
            <CarouselItem key={slide.id} className="w-full">
              <div className="relative w-full min-h-[66vh] flex items-center justify-center">
                {/* Background Image with Darker Blue Overlay */}
                <div 
                  className="absolute inset-0 z-0 bg-cover bg-center" 
                  style={{ backgroundImage: `url(${slide.image})` }}
                >
                  {/* Much Darker Blue Overlay for better text contrast */}
                  <div className="absolute inset-0 bg-[#051836]/85"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10 text-center max-w-5xl mx-auto px-6 py-12">
                  <h1 
                    className="text-4xl md:text-6xl font-display font-bold tracking-tight text-white mb-8 animate-fade-in shadow-text"
                    dangerouslySetInnerHTML={{ __html: slide.text }}
                  />
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation controls */}
        <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                currentSlide === index 
                  ? "bg-white scale-125" 
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
        
        {!isMobile && (
          <>
            <CarouselPrevious className="absolute left-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white border-none h-12 w-12" />
            <CarouselNext className="absolute right-8 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white border-none h-12 w-12" />
          </>
        )}
      </Carousel>
      
      {/* Key Benefits - Preserved from the original design */}
      <div className="bg-background py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300">
              <Clock className="h-8 w-8 text-primary mb-3" />
              <h3 className="mb-1 text-3xl font-bold">4-Week Delivery</h3>
              <p className="text-sm text-muted-foreground">Guaranteed timeline</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300" style={{
              animationDelay: "100ms"
            }}>
              <Shield className="h-8 w-8 text-primary mb-3" />
              <h3 className="mb-1 text-3xl font-bold">Enterprise Grade</h3>
              <p className="text-sm text-muted-foreground">Rigorous security</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300" style={{
              animationDelay: "200ms"
            }}>
              <FileCheck className="h-8 w-8 text-primary mb-3" />
              <h3 className="mb-1 text-3xl font-bold">Custom Solutions</h3>
              <p className="text-sm text-muted-foreground">Built for your needs</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-lg border border-gray-100 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300" style={{
              animationDelay: "300ms"
            }}>
              <MessageSquare className="h-8 w-8 text-primary mb-3" />
              <h3 className="mb-1 text-3xl font-bold">No-BS Approach</h3>
              <p className="text-sm text-muted-foreground">Clear communication & feedback</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
