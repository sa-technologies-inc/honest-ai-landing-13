
import { useState } from 'react';
import { Search, PenTool, Code, Rocket, CheckCircle } from 'lucide-react';

const ProcessStep = ({ 
  number, 
  title, 
  description, 
  icon,
  isActive,
  onClick
}: { 
  number: number, 
  title: string, 
  description: string, 
  icon: React.ReactNode,
  isActive: boolean,
  onClick: () => void
}) => (
  <div className="relative">
    {number < 4 && (
      <div className="absolute left-9 top-9 h-full w-px bg-border" />
    )}
    <div 
      className={`flex items-start gap-4 group cursor-pointer transition-all duration-300 ${isActive ? 'scale-105' : ''}`}
      onClick={onClick}
    >
      <div className={`relative z-10 flex h-18 w-18 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${isActive ? 'bg-primary border-primary' : 'border-primary bg-primary/10'}`}>
        <span className={`text-xl font-display font-semibold ${isActive ? 'text-primary-foreground' : 'text-primary'}`}>
          {number}
        </span>
      </div>
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div className={`transition-all duration-300 ${isActive ? 'text-primary scale-110' : ''}`}>
            {icon}
          </div>
          <h3 className={`text-xl font-semibold transition-all duration-300 ${isActive ? 'text-primary' : ''}`}>{title}</h3>
        </div>
        <p className="text-muted-foreground">{description}</p>
        
        {isActive && (
          <div className="mt-4 bg-muted p-4 rounded-lg animate-fade-in">
            <h4 className="font-medium mb-2">Key Deliverable:</h4>
            {number === 1 && (
              <p className="text-sm">Comprehensive project scope document and technical requirements specification.</p>
            )}
            {number === 2 && (
              <p className="text-sm">Detailed system architecture diagram and integration flow documentation.</p>
            )}
            {number === 3 && (
              <p className="text-sm">Working AI agent with source code and technical implementation guide.</p>
            )}
            {number === 4 && (
              <p className="text-sm">Deployed solution with administrator access and training materials.</p>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
);

const Process = () => {
  const [activeStep, setActiveStep] = useState(1);
  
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
      icon: <Rocket className="h-5 w-5 text-primary" />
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
              isActive={activeStep === index + 1}
              onClick={() => setActiveStep(index + 1)}
            />
          ))}
        </div>

        <div className="mt-16 max-w-xl mx-auto">
          <div className="relative bg-background rounded-2xl p-8 border border-border shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md hover:border-primary/20">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            <h3 className="text-2xl font-semibold mb-6 text-center">Transparency Guarantee</h3>
            
            <div className="space-y-6">
              <div 
                className="flex items-start gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-muted cursor-pointer"
                onClick={() => window.open('#pricing', '_self')}
              >
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">No hidden costs or surprise fees</p>
                  <p className="text-sm text-muted-foreground mt-1">Fixed pricing with all deliverables clearly defined up front</p>
                </div>
              </div>
              
              <div 
                className="flex items-start gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-muted cursor-pointer"
                onClick={() => window.open('#process', '_self')}
              >
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Weekly progress updates</p>
                  <p className="text-sm text-muted-foreground mt-1">Showing exactly what's been accomplished and what's next</p>
                </div>
              </div>
              
              <div 
                className="flex items-start gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-muted cursor-pointer"
              >
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Clear, jargon-free communication</p>
                  <p className="text-sm text-muted-foreground mt-1">We explain complex concepts in simple terms you can understand</p>
                </div>
              </div>
              
              <div 
                className="flex items-start gap-3 p-3 rounded-lg transition-all duration-300 hover:bg-muted cursor-pointer"
                onClick={() => window.open('#contact', '_self')}
              >
                <CheckCircle className="h-6 w-6 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-medium">Money-back guarantee</p>
                  <p className="text-sm text-muted-foreground mt-1">If we don't deliver within the promised timeframe</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
