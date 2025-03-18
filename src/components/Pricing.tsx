
import { Check } from 'lucide-react';

const PricingCard = ({ 
  title, 
  price, 
  description, 
  features, 
  isPopular = false 
}: { 
  title: string, 
  price: string, 
  description: string, 
  features: string[], 
  isPopular?: boolean 
}) => (
  <div className={`relative rounded-2xl p-8 ${isPopular ? 'bg-primary text-primary-foreground shadow-lg border-primary' : 'bg-card border border-border'}`}>
    {isPopular && (
      <span className="absolute top-0 right-8 -translate-y-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-sm">
        Most Popular
      </span>
    )}
    <div className="mb-5">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <div className={`mb-2 flex items-baseline gap-1 ${isPopular ? 'text-primary-foreground' : 'text-foreground'}`}>
        <span className="text-4xl font-display font-bold">{price}</span>
      </div>
      <p className={`text-sm ${isPopular ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
        {description}
      </p>
    </div>
    <ul className="mb-8 space-y-3">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-3">
          <Check className={`h-5 w-5 shrink-0 ${isPopular ? 'text-primary-foreground' : 'text-primary'}`} />
          <span className={`text-sm ${isPopular ? 'text-primary-foreground/90' : 'text-muted-foreground'}`}>{feature}</span>
        </li>
      ))}
    </ul>
    <a
      href="#contact"
      className={`inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-medium shadow-sm transition-colors ${
        isPopular
          ? 'bg-primary-foreground text-primary hover:bg-primary-foreground/90'
          : 'bg-primary text-primary-foreground hover:bg-primary/90'
      }`}
    >
      Get Started
    </a>
  </div>
);

const Pricing = () => {
  const pricingPlans = [
    {
      title: "Starter",
      price: "$8,999",
      description: "For small businesses looking to implement their first AI agent.",
      features: [
        "Custom AI agent development",
        "4-week delivery timeline",
        "Basic integration with 1 platform",
        "2 core functionalities",
        "30 days of support post-launch",
        "Documentation and training"
      ],
      isPopular: false
    },
    {
      title: "Professional",
      price: "$14,999",
      description: "Our most popular plan for growing businesses with complex needs.",
      features: [
        "Advanced AI agent development",
        "4-week accelerated delivery",
        "Integration with up to 3 platforms",
        "Up to 5 custom functionalities",
        "90 days of priority support",
        "Comprehensive documentation",
        "Team training sessions"
      ],
      isPopular: true
    },
    {
      title: "Enterprise",
      price: "Custom",
      description: "For organizations with unique requirements and complex integrations.",
      features: [
        "Enterprise-grade AI solution",
        "Customized timeline",
        "Unlimited platform integrations",
        "Custom functionality development",
        "Dedicated support manager",
        "SLA guarantees",
        "Regular performance reviews",
        "White-labeled solution available"
      ],
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Transparent Pricing, No Surprises
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose the plan that fits your business needs. All plans include our 4-week delivery guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <PricingCard
              key={index}
              title={plan.title}
              price={plan.price}
              description={plan.description}
              features={plan.features}
              isPopular={plan.isPopular}
            />
          ))}
        </div>

        <div className="mt-16 max-w-3xl mx-auto text-center">
          <p className="text-muted-foreground">
            All prices include consultation, design, development, testing, and initial support. Need something different? Contact us for a custom quote.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
