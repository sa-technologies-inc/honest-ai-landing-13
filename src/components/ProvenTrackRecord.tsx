
import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";

const ProvenTrackRecord = () => {
  const [isVisible, setIsVisible] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('proven-track-record');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const achievements = [
    {
      highlight: "100%",
      description: "on time delivery"
    },
    {
      highlight: "30 hrs avg.",
      description: "weekly savings"
    },
    {
      highlight: "SOC 2 Type II",
      description: "Enterprise security and compliance certified"
    },
    {
      highlight: "24 hrs max",
      description: "response time"
    },
    {
      highlight: "Direct team",
      description: "access"
    },
    {
      highlight: "ISO 270001",
      description: "information security management standards"
    },
    {
      highlight: "Google Cloud Partner",
      description: "certified expertise in Vertex AI, Gemini, and Agentic Studio"
    }
  ];

  return (
    <section id="proven-track-record" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            Proven Track Record with Verifiable Results
          </h2>
        </div>

        {/* Desktop Layout - Single horizontal line */}
        <div className={`hidden lg:grid grid-cols-7 gap-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform"
            >
              <div className="text-center space-y-3">
                <div className="text-2xl font-black text-blue-600 leading-tight">
                  {achievement.highlight}
                </div>
                <div className="text-sm text-gray-700 leading-relaxed font-medium">
                  {achievement.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet Layout - 2x4 grid (first row has 4, second row has 3 centered) */}
        <div className={`hidden md:block lg:hidden ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {/* First row - 4 items */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {achievements.slice(0, 4).map((achievement, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform"
              >
                <div className="text-center space-y-2">
                  <div className="text-lg font-black text-blue-600 leading-tight">
                    {achievement.highlight}
                  </div>
                  <div className="text-xs text-gray-700 leading-relaxed font-medium">
                    {achievement.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Second row - 3 items centered */}
          <div className="flex justify-center">
            <div className="grid grid-cols-3 gap-4 max-w-3xl">
              {achievements.slice(4).map((achievement, index) => (
                <div
                  key={index + 4}
                  className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform"
                >
                  <div className="text-center space-y-2">
                    <div className="text-lg font-black text-blue-600 leading-tight">
                      {achievement.highlight}
                    </div>
                    <div className="text-xs text-gray-700 leading-relaxed font-medium">
                      {achievement.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Layout - Single column */}
        <div className={`md:hidden space-y-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform"
            >
              <div className="text-center space-y-3">
                <div className="text-xl font-black text-blue-600 leading-tight">
                  {achievement.highlight}
                </div>
                <div className="text-sm text-gray-700 leading-relaxed font-medium">
                  {achievement.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProvenTrackRecord;
