
import { Clock, Shield, FileCheck, MessageSquare } from 'lucide-react';
import { useState } from 'react';

const Benefits = () => {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const benefits = [
    {
      icon: Clock,
      title: "4-Week Delivery",
      subtitle: "Guaranteed timeline",
      description: "Fast, reliable delivery with transparent milestones",
      color: "text-blue-500"
    },
    {
      icon: Shield,
      title: "Enterprise Grade",
      subtitle: "Rigorous security",
      description: "Bank-level security with compliance standards",
      color: "text-green-500"
    },
    {
      icon: FileCheck,
      title: "Custom Solutions",
      subtitle: "Built for your needs",
      description: "Tailored AI solutions that fit your business perfectly",
      color: "text-purple-500"
    },
    {
      icon: MessageSquare,
      title: "No-BS Approach",
      subtitle: "Clear communication & feedback",
      description: "Honest communication with regular updates",
      color: "text-primary",
      featured: true
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%234f46e5' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon;
            const isHovered = hoveredCard === index;
            const isFeatured = benefit.featured;
            
            return (
              <div
                key={index}
                className={`group relative bg-white p-6 rounded-xl border shadow-sm flex flex-col items-center text-center animate-fade-in transform transition-all duration-500 hover:shadow-2xl cursor-pointer ${
                  isFeatured 
                    ? 'bg-gradient-to-br from-primary to-primary/90 border-primary/20 ring-2 ring-primary/30 hover:scale-110' 
                    : 'border-slate-200 hover:scale-105 hover:border-slate-300'
                } ${isHovered ? 'z-10' : ''}`}
                style={{ animationDelay: `${index * 100}ms` }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Animated background for non-featured cards */}
                {!isFeatured && (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                )}
                
                {/* Icon container with enhanced animations */}
                <div className={`relative z-10 p-3 rounded-full mb-4 transition-all duration-500 ${
                  isFeatured 
                    ? 'bg-white/20' 
                    : 'bg-slate-100 group-hover:bg-gradient-to-br group-hover:from-blue-100 group-hover:to-purple-100'
                } ${isHovered ? 'transform rotate-12 scale-110' : ''}`}>
                  <IconComponent className={`h-8 w-8 transition-all duration-500 ${
                    isFeatured ? 'text-white' : `${benefit.color} group-hover:scale-110`
                  }`} />
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <h3 className={`mb-1 text-2xl md:text-3xl font-bold transition-all duration-300 ${
                    isFeatured ? 'text-white' : 'text-slate-800 group-hover:text-slate-900'
                  }`}>
                    {benefit.title}
                  </h3>
                  <p className={`text-sm mb-2 transition-all duration-300 ${
                    isFeatured ? 'text-white/90' : 'text-slate-600 group-hover:text-slate-700'
                  }`}>
                    {benefit.subtitle}
                  </p>
                  
                  {/* Expandable description */}
                  <div className={`overflow-hidden transition-all duration-500 ${
                    isHovered ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <p className={`text-xs mt-2 leading-relaxed ${
                      isFeatured ? 'text-white/80' : 'text-slate-500'
                    }`}>
                      {benefit.description}
                    </p>
                  </div>
                </div>
                
                {/* Subtle glow effect */}
                <div className={`absolute inset-0 rounded-xl transition-opacity duration-500 ${
                  isFeatured 
                    ? 'bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100'
                    : 'bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100'
                }`}></div>
              </div>
            );
          })}
        </div>
        
        {/* Optional floating elements for visual interest */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-200/20 rounded-full animate-float opacity-50"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-purple-200/20 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }}></div>
      </div>
    </section>
  );
};

export default Benefits;
