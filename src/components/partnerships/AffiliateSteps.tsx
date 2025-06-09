
import { CheckCircle, Users, Shield, Clock, Lightbulb, MessageCircle, Star, Zap, Award, Target, ArrowRight } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';

const AffiliateSteps = () => {
  const isMobile = useIsMobile();
  
  const benefits = [
    {
      icon: <Lightbulb className="h-8 w-8 text-blue-600" />,
      title: "Enable smarter scaling",
      description: "Refer clients to our AI Agent solutions, designed to help them automate processes and achieve faster, smarter growth."
    },
    {
      icon: <CheckCircle className="h-8 w-8 text-blue-600" />,
      title: "Solve client challenges",
      description: "Support your clients by connecting them to affordable, powerful AI automation that transforms how they work."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-600" />,
      title: "Strengthen your relationships",
      description: "Reinforce your role as a trusted advisor by offering clients proven AI solutions that deliver measurable results."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Gain knowledge and confidence",
      description: "Access comprehensive training and practical resources to understand AI and confidently share it with your clients."
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: "Collaborate for success",
      description: "Work closely with us through co-marketing, demos, and real-time support to create a seamless experience for your clients."
    },
    {
      icon: <MessageCircle className="h-8 w-8 text-blue-600" />,
      title: "Stay connected",
      description: "Enjoy dedicated communication channels and 24/7 access to resources and tools that help you unlock new opportunities."
    }
  ];

  const whyPartner = [
    {
      icon: <Star className="h-10 w-10 text-blue-600" />,
      title: "No Fluff",
      description: "Straight talk. No BS."
    },
    {
      icon: <Award className="h-10 w-10 text-blue-600" />,
      title: "We Deliver",
      description: "Clients get what they were promised - or better."
    },
    {
      icon: <Zap className="h-10 w-10 text-blue-600" />,
      title: "Fast Turnaround",
      description: "Go from idea to live AI Agent in under a month."
    },
    {
      icon: <Target className="h-10 w-10 text-blue-600" />,
      title: "Secure & Compliant",
      description: "Built for businesses that take security seriously."
    }
  ];

  return (
    <div>
      {/* We're Here to Help Section with Manufacturing page style */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50/20 via-background to-blue-50/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
              We're Here to Help You Create <span className="text-primary">Real Client Impact</span>
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-16 md:mb-20">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden group">
                {/* Gradient background effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10 text-center space-y-4">
                  <div className="bg-primary/10 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
                
                {/* Decorative corner element */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-primary/10 rounded-full -translate-y-6 translate-x-6 group-hover:scale-150 transition-transform duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Partner With Us Section - Enhanced Visual Appeal */}
      <section className="py-16 md:py-20 bg-gradient-to-br from-blue-50/30 via-background to-blue-50/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
              Why <span className="text-primary">Partner With Us</span>
            </h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-4xl mx-auto">
              Join forces with a team that's committed to your success and your clients' growth
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
            {whyPartner.map((reason, index) => (
              <Card key={index} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border-0 bg-gradient-to-br from-blue-50 to-blue-100 hover:scale-105">
                <CardContent className="p-6 md:p-8 relative overflow-hidden">
                  {/* Background decoration */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-blue-200/30 rounded-full -translate-y-10 translate-x-10 group-hover:scale-150 transition-transform duration-500"></div>
                  
                  <div className="text-center space-y-4 relative z-10">
                    <div className="flex justify-center">
                      <div className="bg-white p-4 rounded-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:rotate-6">
                        {reason.icon}
                      </div>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
                      {reason.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-700 font-medium">
                      {reason.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section with reduced height and relevant image */}
      <section className="py-10 md:py-16 bg-gradient-to-r from-blue-50/40 to-blue-100/40">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-8 md:gap-12 items-center">
            {/* Content section - left side */}
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <h3 className="text-2xl md:text-3xl font-bold mb-8 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Let's make AI profitable - for your clients and for you.
              </h3>
              <div className="flex justify-center lg:justify-start">
                <a href="https://honestai.tolt.io/login" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full px-8 md:px-16 py-6 md:py-8 text-lg md:text-xl font-semibold h-auto w-full max-w-xs md:max-w-none md:w-auto">
                    Apply to our Partner Program
                    <ArrowRight className="ml-3 md:ml-4 h-6 w-6 md:h-7 md:w-7" />
                  </Button>
                </a>
              </div>
            </div>
            
            {/* Image section - right side with AI/partnership-related image */}
            <div className="w-full lg:w-1/2 flex justify-center mt-6 lg:mt-0">
              <div className="relative w-full max-w-md lg:max-w-lg">
                <div className="bg-gradient-to-tr from-primary/20 to-transparent p-3 md:p-4 rounded-2xl">
                  <img 
                    src="/lovable-uploads/f3d7f1d3-5ac0-472d-aedd-94a195a88fb5.png" 
                    alt="Business partnership and collaboration in AI technology" 
                    className="rounded-xl w-full h-[200px] sm:h-[250px] md:h-[300px] object-cover shadow-xl transform hover:scale-[1.02] transition-all duration-500"
                  />
                </div>
                
                {/* Partnership badge */}
                <div className={`absolute ${isMobile ? 'top-1/4 right-0 transform translate-x-[40%]' : 'top-1/4 right-0 transform translate-x-[50%]'} bg-white py-2 md:py-3 px-4 md:px-6 rounded-full shadow-lg flex items-center gap-2 md:gap-3 animate-float`}>
                  <Star className="h-4 w-4 md:h-5 md:w-5 text-primary" />
                  <span className="text-primary text-sm md:text-base font-medium">Partnership</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AffiliateSteps;
