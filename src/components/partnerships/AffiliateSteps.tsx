
import { Users, Target, Handshake, Globe2, Lightbulb, Network, MessageSquare, TrendingUp } from 'lucide-react';
import { Button } from "@/components/ui/button";

const AffiliateSteps = () => {
  const whyYouItems = [
    {
      icon: Users,
      title: "You're a Trusted Partner",
      description: "Whether you advise clients on strategy or manage their tech operations, you have deep relationships with decision-makers and a clear understanding of their business challenges - something no platform can replicate."
    },
    {
      icon: Target,
      title: "You Drive Real Solutions",
      description: "Your ability to recommend the right capabilities at the right time makes you the perfect connector between client needs and our GCC solutions."
    },
    {
      icon: Handshake,
      title: "It's a Mutually Rewarding Partnership",
      description: "Grow your revenue while helping your clients scale efficiently and cost-effectively."
    }
  ];

  const whyPartnerItems = [
    {
      icon: Globe2,
      title: "Extend Your Portfolio",
      description: "Add AI-powered offshore capabilities to your service offerings."
    },
    {
      icon: Users,
      title: "Offload Complex Projects",
      description: "Leverage our dedicated offshore engineering teams for challenging initiatives."
    },
    {
      icon: TrendingUp,
      title: "Enhance Client Outcomes",
      description: "Deliver intelligent automation and scalable support solutions."
    },
    {
      icon: Network,
      title: "Expand Geographic Reach",
      description: "Tap into Global Capability Centers (GCCs) to serve clients worldwide."
    },
    {
      icon: Lightbulb,
      title: "Offer Integrated Services",
      description: "Provide AI agents, automation workflows, and round-the-clock support."
    }
  ];

  const howYouCanHelpItems = [
    {
      icon: Handshake,
      title: "Warm Introductions",
      description: "Connect us with clients who could benefit from offshore delivery teams."
    },
    {
      icon: Target,
      title: "Identify Potential Opportunities",
      description: "Spot the right opportunities within your network and let us know where we can add value."
    },
    {
      icon: MessageSquare,
      title: "Share Your Insights",
      description: "Offer feedback on our offerings so we can tailor them better to your clients' unique needs."
    },
    {
      icon: Network,
      title: "Promote Our Capabilities",
      description: "Mention us in relevant conversations or share our solutions in your network to expand our reach."
    }
  ];

  return (
    <div className="space-y-16 md:space-y-24">
      {/* Why You? Section */}
      <section className="py-16 md:py-24 bg-[#051836]">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-white">
              Why <span className="text-primary">You?</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto">
              You bring unique value that technology alone cannot provide
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {whyYouItems.map((item, index) => (
              <div 
                key={item.title}
                className="bg-white/10 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-sm border border-white/20 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="bg-primary/20 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary h-6 w-6 md:h-7 md:w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With SA Technologies? Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
              Why Partner With <span className="text-primary">SA Technologies?</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
              Expand your capabilities and deliver exceptional value to your clients
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {whyPartnerItems.map((item, index) => (
              <div 
                key={item.title}
                className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-start gap-4">
                  <div className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary h-6 w-6 md:h-7 md:w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How Can You Help Us? Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-50/20 via-background to-blue-50/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-6">
              How Can You <span className="text-primary">Help Us?</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto">
              Partner with us to create mutual success and deliver exceptional value
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {howYouCanHelpItems.map((item, index) => (
              <div 
                key={item.title}
                className="bg-white p-6 md:p-8 rounded-xl shadow-sm border border-primary/10 transform hover:translate-y-[-5px] transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary h-6 w-6 md:h-7 md:w-7" />
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-gray-800">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-base md:text-lg">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-12 md:mt-16">
            <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg border border-primary/10 max-w-2xl mx-auto">
              <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                Ready to Partner with Us?
              </h3>
              <p className="text-muted-foreground text-lg mb-6">
                Join SA Technologies' Partner Program and start delivering AI-powered offshore excellence to your clients today.
              </p>
              <a href="https://honestai.tolt.io/login" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full px-8 py-3">
                  Get Started Now
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AffiliateSteps;
