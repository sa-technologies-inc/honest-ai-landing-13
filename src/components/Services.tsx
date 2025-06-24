import { Bot, Clock, ShieldCheck, Lightbulb, FileText, MessageCircle } from 'lucide-react';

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
      title: "Business-First, Always",
      description: "We harness GPT-4.1, Claude 4 and Llama 4 to tackle real challenges—automating documents, powering decision-support agents, and boosting service workflows—with outcomes you can measure."
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Rapid Deployment",
      description: "By building on LangChain and Semantic Kernel and training with TensorFlow and PyTorch, we transform approved concepts into live AI agents in weeks, not months."
    },
    {
      icon: <ShieldCheck className="h-6 w-6" />,
      title: "Seamless System Integration",
      description: "Our Pinecone-backed search layer taps directly into your data, and Dialogflow CX delivers a ready-to-use chat interface—no rip-and-replace, no heavy IT lift."
    },
    {
      icon: <Lightbulb className="h-6 w-6" />,
      title: "Transparent, Collaborative Process",
      description: "You'll see every step—from prompt iterations to performance metrics in MLflow—so there are no surprises, only shared progress."
    },
    {
      icon: <FileText className="h-6 w-6" />,
      title: "User-Ready by Design",
      description: "With explainable outputs and an intuitive Dialogflow CX front end, your team can jump in day one without a steep learning curve."
    },
    {
      icon: <MessageCircle className="h-6 w-6" />,
      title: "You Own Everything",
      description: "All code, trained models, and documentation become yours—no black boxes, no vendor lock-in, just full control over your AI solutions."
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

        {/* Book a Meeting CTA */}
        <div className="text-center">
          <a 
            href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-md"
          >
            Book a Meeting
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
