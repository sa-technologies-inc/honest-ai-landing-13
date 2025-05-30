
import { Bot, Calendar, Code, LineChart, Shield, Zap } from 'lucide-react';

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="group p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:shadow-md hover:border-primary/20 animate-fade-in">
    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const Features = () => {
  const features = [
    {
      icon: <Bot className="h-6 w-6" />,
      title: "Designed Around Your Workflow",
      description: "We don't believe in generic solutions. Every AI agent is built to fit naturally into your operations, reducing friction and maximizing usability."
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "Outcome-Oriented Engineering",
      description: "We start with your business goals and work backwards—ensuring that every feature has purpose, and every integration serves a real function."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Agile, Collaborative Process",
      description: "You're not left in the dark. We work in sprints, share frequent updates, and adjust quickly based on feedback, so the final product meets your expectations."
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Real-World Readiness",
      description: "Our agents are tested in real use cases, under real conditions—so you get a solution that works from day one, not just in theory."
    },
    {
      icon: <LineChart className="h-6 w-6" />,
      title: "Built by Specialists",
      description: "From data infrastructure to model tuning, every step is handled by experts with deep technical know-how and proven delivery experience."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Ongoing Optimization & Support",
      description: "Deployment isn't the end. We continue to refine performance, monitor results, and support your team long after go-live."
    }
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Straightforward AI Development
          </h2>
          <p className="text-lg text-muted-foreground">
            We focus on practicality and results, not buzzwords and hype. Here's what makes our service different.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
