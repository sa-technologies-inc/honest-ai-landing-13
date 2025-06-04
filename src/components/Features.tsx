
import { Shield, Users, Clock, CheckCircle } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Enterprise Security",
      description: "SOC 2 Type II and ISO 27001 certified with Google Cloud infrastructure ensuring your data stays secure."
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Direct Team Access",
      description: "Work directly with your dedicated AI development team. No middlemen, no miscommunication."
    },
    {
      icon: <Clock className="h-8 w-8 text-primary" />,
      title: "Delivery in Weeks",
      description: "Your custom AI agent will be built and deployed within weeks, guaranteed."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-primary" />,
      title: "100% Success Rate",
      description: "Every project delivered on time with measurable results. No exceptions, no excuses."
    }
  ];

  return (
    <section id="features" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Honest AI Development
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Why Choose <span className="text-primary">Honest AI</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            No BS. Just enterprise-grade AI solutions delivered with transparency, reliability, and verifiable results.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
