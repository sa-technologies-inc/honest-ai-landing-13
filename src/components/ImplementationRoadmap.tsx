
import { CheckCircle, Users, RefreshCw, Rocket } from 'lucide-react';

const RoadmapStep = ({ 
  icon, 
  title, 
  description, 
  stepNumber 
}: { 
  icon: React.ReactNode;
  title: string;
  description: string;
  stepNumber: number;
}) => (
  <div className="group relative">
    <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 transition-all duration-300 hover:shadow-md hover:border-primary/20 animate-fade-in backdrop-blur-sm h-full">
      <div className="rounded-full bg-primary/10 w-16 h-16 flex items-center justify-center mb-4 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
        {icon}
      </div>
      <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold">
        {stepNumber}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
      <p className="text-slate-300 leading-relaxed">{description}</p>
    </div>
  </div>
);

const ImplementationRoadmap = () => {
  const steps = [
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: "Proof of Concept",
      description: "Build a working prototype of your custom AI agent to validate feasibility and demonstrate core value."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Pilot Program",
      description: "Roll out the prototype to a small, targeted user group within your organization for real-world testing."
    },
    {
      icon: <RefreshCw className="h-8 w-8" />,
      title: "Feedback & Iteration",
      description: "Collect user insights, refine features, and optimize performance to ensure the agent meets your team's needs."
    },
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Full-Scale Deployment",
      description: "Launch the polished, tailored AI agent across the entire organization for maximum impact."
    }
  ];

  return (
    <section id="implementation-roadmap" className="py-24 bg-[#051836]">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white">
            Implementation Roadmap
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <RoadmapStep
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
              stepNumber={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImplementationRoadmap;
