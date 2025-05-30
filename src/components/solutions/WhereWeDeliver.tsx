
import { Building2, Users, HeadphonesIcon, Briefcase, Shield } from 'lucide-react';

const WhereWeDeliver = () => {
  const impacts = [
    {
      icon: Building2,
      title: "Operations & Compliance",
      description: "Reduce bottlenecks and errors by automating document-heavy, rules-based workflows."
    },
    {
      icon: HeadphonesIcon,
      title: "Customer Experience",
      description: "Improve response time and satisfaction with 24/7 AI support that understands your domain."
    },
    {
      icon: Users,
      title: "HR & Internal Services",
      description: "Free up your teams with AI agents that manage queries, onboarding, scheduling, and internal documentation."
    },
    {
      icon: Briefcase,
      title: "Sales & Marketing",
      description: "Use AI to analyze prospect data, draft outbound campaigns, and surface actionable insights—faster."
    },
    {
      icon: Shield,
      title: "Public Sector & Government",
      description: "Deliver secure, responsible AI agents that automate case intake, form processing, and citizen communication."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-primary/5 to-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            Where Our Agents Deliver <span className="text-primary">Impact</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            We've built solutions across a range of domains—always with a focus on ROI, adoption, and integration.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {impacts.map((impact, index) => (
            <div 
              key={impact.title}
              className="bg-blue-50/80 p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0">
                  <impact.icon className="text-primary h-6 w-6 md:h-7 md:w-7" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                    {impact.title}
                  </h3>
                  <p className="text-muted-foreground text-base md:text-lg">
                    {impact.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhereWeDeliver;
