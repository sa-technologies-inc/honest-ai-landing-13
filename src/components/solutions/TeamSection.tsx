
import { User, Code, Target, Shield } from 'lucide-react';

const TeamSection = () => {
  const teamRoles = [
    {
      icon: Target,
      title: "AI Solutions Architect",
      description: "Designs the agent's overall blueprint, ensuring alignment with your business goals and tech stack."
    },
    {
      icon: Code,
      title: "AI Engineer / Prompt Developer", 
      description: "Builds and refines the agent's intelligence using advanced LLM techniques and integrations."
    },
    {
      icon: User,
      title: "AI Product Manager",
      description: "Drives clarity, timelines, and measurable value through structured execution and feedback loops."
    },
    {
      icon: Shield,
      title: "DevOps & Deployment Engineer",
      description: "Ensures secure, stable deployment with robust monitoring and scalability built in."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-[#051836]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-white">
            The Right Team to Build Your <span className="text-primary">AI Agent</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto">
            At Honest AI, we deploy a specialized 4-role team to bring your AI agent to life — fast, scalable, and enterprise-ready:
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {teamRoles.map((role, index) => (
            <div 
              key={role.title}
              className="bg-white/10 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-sm border border-white/20 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/20 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0">
                  <role.icon className="text-primary h-6 w-6 md:h-7 md:w-7" />
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">
                    {role.title}
                  </h3>
                  <p className="text-gray-300 text-base md:text-lg">
                    {role.description}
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

export default TeamSection;
