
import { Bot, Clock, ShieldCheck, Lightbulb, FileText, MessageCircle, Activity } from 'lucide-react';

const ServiceCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="group p-6 rounded-2xl bg-slate-800/50 border border-slate-700/50 transition-all duration-300 hover:shadow-md hover:border-primary/20 animate-fade-in backdrop-blur-sm">
    <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>
    <p className="text-slate-300">{description}</p>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: <Bot className="h-6 w-6" />,
      title: "Custom AI Agents",
      description: "Tailored AI solutions built specifically for your business operations, whether it's document automation, decision support, or AI chatbots."
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "4-Week Development",
      description: "We follow an agile, time-boxed model to deliver your solution within 4 weeks—without compromising on quality or functionality."
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Enterprise-Grade Security",
      description: "Rigorous protocols in data protection, model reliability, and compliance for organizations with elevated security standards."
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Practical Generative AI",
      description: "Apply generative AI solutions where they drive value, such as summarizing documents, drafting content, or improving customer service."
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "Document Automation",
      description: "Intelligent systems that process, analyze and extract data from documents to streamline your business operations."
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "Conversational Interfaces",
      description: "Custom AI chatbots and virtual assistants that handle customer inquiries and internal support efficiently."
    }
  ];

  return (
    <section id="services" className="py-24 bg-[#051836]">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-white">
            AI Solutions That Actually Deliver
          </h2>
          <p className="text-lg text-gray-300">
            As a results-focused AI agency, we help businesses and government agencies achieve meaningful outcomes with AI. Here's how we're different.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
