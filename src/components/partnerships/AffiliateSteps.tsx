
import { CheckCircle, Users, Shield, Clock, Lightbulb, MessageCircle } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

const AffiliateSteps = () => {
  const benefits = [
    {
      icon: <Lightbulb className="h-8 w-8 text-primary" />,
      title: "Enable smarter scaling",
      description: "Refer clients to our AI Agent solutions, designed to help them automate processes and achieve faster, smarter growth."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "Solve client challenges",
      description: "Support your clients by connecting them to affordable, powerful AI automation that transforms how they work."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Strengthen your relationships",
      description: "Reinforce your role as a trusted advisor by offering clients proven AI solutions that deliver measurable results."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Gain knowledge and confidence",
      description: "Access comprehensive training and practical resources to understand AI and confidently share it with your clients."
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Collaborate for success",
      description: "Work closely with us through co-marketing, demos, and real-time support to create a seamless experience for your clients."
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-primary" />,
      title: "Stay connected",
      description: "Enjoy dedicated communication channels and 24/7 access to resources and tools that help you unlock new opportunities."
    }
  ];

  const whyPartner = [
    {
      title: "No Fluff",
      description: "Straight talk. No BS."
    },
    {
      title: "We Deliver",
      description: "Clients get what they were promised - or better."
    },
    {
      title: "Fast Turnaround",
      description: "Go from idea to live AI Agent in under a month."
    },
    {
      title: "Secure & Compliant",
      description: "Built for businesses that take security seriously."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-primary/5">
      <div className="container mx-auto px-4 md:px-6">
        {/* We're Here to Help Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            We're Here to Help You Create <span className="text-primary">Real Client Impact</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-24">
          {benefits.map((benefit, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-primary/10">
              <CardContent className="p-6 md:p-8">
                <div className="flex flex-col items-center text-center space-y-4">
                  <div className="bg-primary/10 p-4 rounded-full group-hover:bg-primary/20 transition-colors duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold">{benefit.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Why Partner With Us Section */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Why <span className="text-primary">Partner With Us</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
          {whyPartner.map((reason, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-primary/10">
              <CardContent className="p-6 md:p-8">
                <div className="text-center space-y-3">
                  <h3 className="text-lg md:text-xl font-bold text-primary">{reason.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Final CTA */}
        <div className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-8">
            Let's make AI profitable - for your clients and for you.
          </h3>
        </div>
      </div>
    </section>
  );
};

export default AffiliateSteps;
