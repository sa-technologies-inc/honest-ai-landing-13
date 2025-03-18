
import { CheckCircle, Circle } from 'lucide-react';

const ProcessStep = ({ 
  number, 
  title, 
  description, 
  isActive = false 
}: { 
  number: number, 
  title: string, 
  description: string, 
  isActive?: boolean 
}) => (
  <div className="relative">
    {number < 4 && (
      <div className="absolute left-9 top-9 h-full w-px bg-border" />
    )}
    <div className="flex items-start gap-4 group">
      <div className={`relative z-10 flex h-18 w-18 shrink-0 items-center justify-center rounded-full border-2 ${isActive ? 'border-primary bg-primary/10' : 'border-border bg-background'} transition-all duration-300`}>
        <span className={`text-xl font-display font-semibold ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
          {number}
        </span>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  </div>
);

const Process = () => {
  const steps = [
    {
      title: "Consultation",
      description: "We start with a deep dive into your business needs to understand exactly what you're trying to achieve with AI."
    },
    {
      title: "Custom Design",
      description: "Based on your requirements, we design a tailored AI agent that integrates perfectly with your existing workflow."
    },
    {
      title: "Development",
      description: "Our team builds your solution with regular check-ins to ensure we're on the right track and making adjustments as needed."
    },
    {
      title: "Delivery & Support",
      description: "After thorough testing, we deliver your AI agent within 4 weeks and provide training and ongoing support."
    }
  ];

  return (
    <section id="process" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            The Process
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            How We Build in 4 Weeks
          </h2>
          <p className="text-lg text-muted-foreground">
            Our streamlined development process delivers functional AI agents in a fraction of the time without sacrificing quality.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-12 py-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              number={index + 1}
              title={step.title}
              description={step.description}
              isActive={index === 0} // Make the first one active, you can change this based on your needs
            />
          ))}
        </div>

        <div className="mt-16 max-w-xl mx-auto bg-background rounded-2xl p-8 border border-border shadow-sm">
          <h3 className="text-2xl font-semibold mb-4 text-center">Transparency Guarantee</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
              <p>No hidden costs or surprise fees during development</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
              <p>Weekly progress updates showing exactly what's been accomplished</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
              <p>Clear, jargon-free communication throughout the process</p>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
              <p>Money-back guarantee if we don't deliver within the promised timeframe</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
