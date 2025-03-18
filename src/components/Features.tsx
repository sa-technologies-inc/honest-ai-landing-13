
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
      title: "Custom AI Agents",
      description: "Tailored AI solutions designed specifically for your business needs and processes."
    },
    {
      icon: <Calendar className="h-6 w-6" />,
      title: "4-Week Delivery",
      description: "Get your functional AI agent up and running in just 4 weeks, not months."
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "No-BS Approach",
      description: "Clear communication and honest feedback at every step of the development process."
    },
    {
      icon: <Code className="h-6 w-6" />,
      title: "Expert Development",
      description: "Built by specialists who know how to create AI agents that deliver real results."
    },
    {
      icon: <LineChart className="h-6 w-6" />,
      title: "Proven Results",
      description: "Data-driven development with measurable outcomes and performance metrics."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with continuous monitoring and support."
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
