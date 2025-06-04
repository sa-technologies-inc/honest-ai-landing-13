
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
      description: "On-time project delivery record"
    },
    {
      highlight: "30+ hours",
      description: "Average weekly time savings per client"
    },
    {
      highlight: "SOC 2 Type II",
      description: "Enterprise security compliance certified"
    },
    {
      highlight: "< 24 hours",
      description: "Maximum response time guarantee"
    },
    {
      highlight: "Direct access",
      description: "To your dedicated development team"
    },
    {
      highlight: "ISO 27001",
      description: "Information security management certified"
    },
    {
      highlight: "Google Cloud",
      description: "Certified partner in AI and ML solutions"
    }
  ];

  return (
    <section id="proven-track-record" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6 transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            Proven Track Record with Verifiable Results
          </h2>
          <p className={`text-lg md:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed transition-all duration-700 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            In a world of AI hype, we deliver verifiable results with transparent communication, guaranteed timelines, and enterprise-grade security on Google Cloud.
          </p>
        </div>

        {/* Desktop Layout - Single horizontal line with consistent height and alignment */}
        <div className={`hidden lg:grid grid-cols-7 gap-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform h-[200px] flex flex-col"
            >
              {/* Blue highlighted content - fixed height container */}
              <div className="flex items-center justify-center h-[80px] mb-4">
                <div className="text-lg font-black text-blue-600 leading-tight text-center">
                  {achievement.highlight}
                </div>
              </div>
              {/* Black description content - fixed height container */}
              <div className="flex items-center justify-center h-[80px] flex-grow">
                <div className="text-sm text-gray-700 leading-tight font-medium text-center">
                  {achievement.description}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet Layout - 2 rows with consistent alignment */}
        <div className={`hidden md:block lg:hidden ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {/* First row - 4 items */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {achievements.slice(0, 4).map((achievement, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform h-[180px] flex flex-col"
              >
                {/* Blue highlighted content - fixed height container */}
                <div className="flex items-center justify-center h-[70px] mb-3">
                  <div className="text-lg font-black text-blue-600 leading-tight text-center">
                    {achievement.highlight}
                  </div>
                </div>
                {/* Black description content - fixed height container */}
                <div className="flex items-center justify-center h-[70px] flex-grow">
                  <div className="text-xs text-gray-700 leading-tight font-medium text-center">
                    {achievement.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Second row - 3 items centered */}
          <div className="flex justify-center">
            <div className="grid grid-cols-3 gap-4 max-w-3xl w-full">
              {achievements.slice(4).map((achievement, index) => (
                <div
                  key={index + 4}
                  className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform h-[180px] flex flex-col"
                >
                  {/* Blue highlighted content - fixed height container */}
                  <div className="flex items-center justify-center h-[70px] mb-3">
                    <div className="text-lg font-black text-blue-600 leading-tight text-center">
                      {achievement.highlight}
                    </div>
                  </div>
                  {/* Black description content - fixed height container */}
                  <div className="flex items-center justify-center h-[70px] flex-grow">
                    <div className="text-xs text-gray-700 leading-tight font-medium text-center">
                      {achievement.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Layout - Single column with consistent alignment */}
        <div className={`md:hidden space-y-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.3s' }}>
          {achievements.map((achievement, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 transform h-[160px] flex flex-col"
            >
              {/* Blue highlighted content - fixed height container */}
              <div className="flex items-center justify-center h-[60px] mb-3">
                <div className="text-xl font-black text-blue-600 leading-tight text-center">
                  {achievement.highlight}
                </div>
              </div>
              {/* Black description content - fixed height container */}
              <div className="flex items-center justify-center h-[60px] flex-grow">
                <div className="text-sm text-gray-700 leading-tight font-medium text-center">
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
