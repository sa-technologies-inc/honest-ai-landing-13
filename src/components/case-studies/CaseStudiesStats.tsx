
import { BarChart3, Clock, Shield, Users } from 'lucide-react';

const CaseStudiesStats = () => {
  const stats = [
    {
      icon: BarChart3,
      title: "Average ROI Increase",
      value: "300%",
      description: "Return on investment within 6 months",
      color: "text-blue-500"
    },
    {
      icon: Clock,
      title: "Faster Delivery",
      value: "50%",
      description: "Quicker than industry standard",
      color: "text-green-500"
    },
    {
      icon: Shield,
      title: "Security Compliance",
      value: "100%",
      description: "Enterprise-grade security maintained",
      color: "text-purple-500"
    },
    {
      icon: Users,
      title: "Team Productivity",
      value: "40%",
      description: "Average improvement in efficiency",
      color: "text-orange-500"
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
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Proven Impact Across Industries
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our case studies demonstrate consistent results and measurable improvements for our clients
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            
            return (
              <div
                key={index}
                className="group relative bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center text-center animate-fade-in transform transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:border-slate-300 cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Animated background */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Icon container */}
                <div className="relative z-10 p-3 rounded-full mb-4 transition-all duration-500 bg-slate-100 group-hover:bg-gradient-to-br group-hover:from-blue-100 group-hover:to-purple-100">
                  <IconComponent className={`h-8 w-8 transition-all duration-500 ${stat.color} group-hover:scale-110`} />
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`text-4xl font-bold mb-2 transition-all duration-300 ${stat.color} group-hover:scale-110`}>
                    {stat.value}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-slate-900">
                    {stat.title}
                  </h3>
                  <p className="text-sm text-slate-600 group-hover:text-slate-700">
                    {stat.description}
                  </p>
                </div>
                
                {/* Subtle glow effect */}
                <div className="absolute inset-0 rounded-xl transition-opacity duration-500 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesStats;
