
import { FileText, MessageCircle, TrendingUp, Edit3, Workflow } from 'lucide-react';

const WhatWeBuild = () => {
  const solutions = [
    {
      icon: FileText,
      title: "Document Intelligence",
      description: "Automate data extraction, classification, and analysis from invoices, contracts, reports, and more."
    },
    {
      icon: MessageCircle,
      title: "Conversational Agents",
      description: "AI-powered chat interfaces that handle customer queries, HR requests, IT support, or internal FAQs—24/7 and context-aware."
    },
    {
      icon: TrendingUp,
      title: "Decision Support Agents",
      description: "AI copilots that analyze data, summarize trends, and surface recommendations—turning information into action."
    },
    {
      icon: Edit3,
      title: "Content Acceleration",
      description: "Streamline knowledge work with generative AI tools for summarizing, drafting, editing, or transforming content at scale."
    },
    {
      icon: Workflow,
      title: "Workflow Automation",
      description: "Agents that trigger actions, update systems, and manage repetitive tasks across tools—reducing manual effort across teams."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
            What We <span className="text-primary">Build</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Our AI agents are designed for functionality, adoption, and performance. 
            Every solution is tailored to your workflows and built to deliver business outcomes.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {solutions.map((solution, index) => (
            <div 
              key={solution.title}
              className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center mb-4 md:mb-6">
                <solution.icon className="text-primary h-6 w-6 md:h-7 md:w-7" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                {solution.title}
              </h3>
              <p className="text-muted-foreground text-base md:text-lg">
                {solution.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatWeBuild;
