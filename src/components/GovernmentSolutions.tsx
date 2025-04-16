
import { ShieldCheck, Database, Users, Lock } from 'lucide-react';

const SolutionCard = ({ 
  icon, 
  title, 
  description 
}: { 
  icon: React.ReactNode, 
  title: string, 
  description: string 
}) => (
  <div className="p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:shadow-md hover:border-primary/20 animate-fade-in">
    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground">{description}</p>
  </div>
);

const GovernmentSolutions = () => {
  const solutions = [
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "FedRAMP-Compliant AI Systems",
      description: "We develop cloud-ready AI applications aligned with FedRAMP requirements for federal-level deployment and maximum security."
    },
    {
      icon: <Database className="h-6 w-6" />,
      title: "AI for Data Processing Automation",
      description: "Use AI to extract, sort, and process large volumes of structured and unstructured data, reducing time and improving accuracy."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Citizen-Facing AI Chatbots",
      description: "Deploy AI chatbots to improve citizen experiences, reduce service backlogs, and automate public inquiries efficiently."
    },
    {
      icon: <Lock className="h-6 w-6" />,
      title: "End-to-End AI Risk Management",
      description: "Our solutions include model monitoring, performance auditing, and built-in safeguards for long-term compliance and security."
    }
  ];

  return (
    <section id="government" className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Government Solutions
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            AI Solutions That Meet the Highest Security Standards
          </h2>
          <p className="text-lg text-muted-foreground">
            We specialize in secure, scalable, and compliant AI solutions for government agencies and public sector organizations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <SolutionCard
              key={index}
              icon={solution.icon}
              title={solution.title}
              description={solution.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default GovernmentSolutions;
