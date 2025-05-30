
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from "@/components/ui/button";

const AIPlatformsShowcase = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const platforms = [
    {
      title: "Vehicle Manufacturing Intelligence Platform",
      images: [
        "/lovable-uploads/8048fba2-c561-42d8-9d62-70aaa756e07c.png",
        "/lovable-uploads/8cd82213-8355-4af8-b56f-477b2676a416.png",
        "/lovable-uploads/a421722c-1b4e-4c32-a5f1-c3913a63fdaf.png",
        "/lovable-uploads/e282d765-9db8-4c44-b64b-582ff0f6b04f.png",
        "/lovable-uploads/87913b63-cdc9-4115-a762-67d6e6479f7b.png",
        "/lovable-uploads/1d59ebe1-8c29-4019-8641-265bb4a5b063.png"
      ],
      features: [
        "Production Efficiency Tracking: Monitor real vs. predicted output to stay ahead of delays.",
        "Accessibility Modifications: Real-time tracking of adaptation volumes and trends.",
        "Quality Inspections: Daily pass rates with automated compliance reporting.",
        "Live Vehicle Pipeline: View production stages and delivery readiness.",
        "Vehicle Type Analytics: Breakdown by category for better planning and resource allocation.",
        "Built on ELT Platform: Unified data sources, pipelines, and transformations for scalable insights."
      ],
      layout: "imageLeft"
    }
  ];

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => 
      prev === 0 ? platforms[0].images.length - 1 : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => 
      prev === platforms[0].images.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="py-16 md:py-24 bg-[#051836]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-white">
            AI-Enabled <span className="text-primary">Platforms</span> in Action
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            See how our custom AI solutions transform operations across industries with real-time insights and intelligent automation.
          </p>
        </div>

        {platforms.map((platform, platformIndex) => (
          <div key={platformIndex} className="mb-16 md:mb-24">
            <div className={`flex flex-col ${platform.layout === 'imageLeft' ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12`}>
              
              {/* Image Section */}
              <div className="w-full lg:w-1/2">
                <div className="relative bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="relative w-full aspect-video overflow-hidden rounded-lg bg-white">
                    <img 
                      src={platform.images[currentImageIndex]}
                      alt={`${platform.title} screenshot ${currentImageIndex + 1}`}
                      className="w-full h-full object-contain transition-all duration-300"
                    />
                    
                    {/* Navigation Arrows */}
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handlePrevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-0 text-gray-800 h-10 w-10"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={handleNextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white border-0 text-gray-800 h-10 w-10"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                  
                  {/* Image Indicators */}
                  <div className="flex justify-center mt-4 gap-2">
                    {platform.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentImageIndex ? 'bg-primary' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Section */}
              <div className="w-full lg:w-1/2">
                <div className="h-full flex flex-col justify-center">
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-6 text-white">
                    {platform.title}
                  </h3>
                  
                  <div className="space-y-4">
                    {platform.features.map((feature, index) => (
                      <div 
                        key={index}
                        className="flex items-start gap-3 animate-fade-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                        <p className="text-gray-300 text-base md:text-lg leading-relaxed">
                          {feature}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AIPlatformsShowcase;
