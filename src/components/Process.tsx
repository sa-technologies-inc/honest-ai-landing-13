
import { Search, PenTool, Code, RocketLaunch, CheckCircle } from 'lucide-react';

const ProcessStep = ({ 
  number, 
  title, 
  description, 
  icon
}: { 
  number: number, 
  title: string, 
  description: string, 
  icon: React.ReactNode
}) => (
  <div className="relative">
    {number < 4 && (
      <div className="absolute left-9 top-9 h-full w-px bg-border" />
    )}
    <div className="flex items-start gap-4 group">
      <div className="relative z-10 flex h-18 w-18 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary/10 transition-all duration-300">
        <span className="text-xl font-display font-semibold text-primary">
          {number}
        </span>
      </div>
      <div>
        <div className="flex items-center gap-2 mb-2">
          {icon}
          <h3 className="text-xl font-semibold">{title}</h3>
        </div>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  </div>
);

const Process = () => {
  const steps = [
    {
      title: "AI Consultation & Use Case Discovery",
      description: "We start with a strategic consultation to define your goals, scope, and target outcomes. Perfect for companies running a proof of concept or exploring AI for the first time.",
      icon: <Search className="h-5 w-5 text-primary" />
    },
    {
      title: "Custom AI Design & Integration Planning",
      description: "We architect the solution to match your systems and requirements—whether you need CRM integration, document processing automation, or intelligent decision support.",
      icon: <PenTool className="h-5 w-5 text-primary" />
    },
    {
      title: "AI Agent Development",
      description: "Our team builds your custom AI agent with milestone-based check-ins, clear deliverables, and continuous feedback loops to ensure alignment with your objectives.",
      icon: <Code className="h-5 w-5 text-primary" />
    },
    {
      title: "Delivery, Launch & Support",
      description: "Within 4 weeks, your AI agent is delivered, tested, and deployed. We also provide full documentation, training, and up to 90 days of support depending on your plan.",
      icon: <RocketLaunch className="h-5 w-5 text-primary" />
    }
  ];

  return (
    <section id="process" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Our Process
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            4-Stage AI Development Process
          </h2>
          <p className="text-lg text-muted-foreground">
            We've streamlined our AI consulting services into a repeatable 4-step delivery model to ensure clarity, predictability, and fast results.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-12 py-8">
          {steps.map((step, index) => (
            <ProcessStep
              key={index}
              number={index + 1}
              title={step.title}
              description={step.description}
              icon={step.icon}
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
