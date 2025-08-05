import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, Clock, TrendingUp, CheckCircle, Zap, Award, Users, Home } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const AIFinServ = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsVisible(true);
    if (location.state?.scrollToId) {
      const element = document.getElementById(location.state.scrollToId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth'
          });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const features = [
    {
      icon: Clock,
      title: "Instant Automation from Day One",
      description: "Achieve 40–60% resolution rates right out of the box—no fine-tuning, no months-long training cycles.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Users,
      title: "Superhuman Support, at Scale",
      description: "Handle sensitive conversations with confidence. Clients like Yonder and Plum see 80–98% CSAT in production.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Shield,
      title: "Compliance Without Compromise",
      description: "Built for the regulatory rigor of financial services. Every step is transparent, secure, and audit-ready.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Beyond Basic Chatbots",
      description: "Other agents stop at frontline questions. This one goes deeper—automating specialist workflows, back-office operations, and escalations.",
      color: "from-blue-500 to-blue-600"
    }
  ];

  const securityFeatures = [
    { icon: Shield, title: "End-to-end encryption" },
    { icon: Award, title: "SOC2 compliance" },
    { icon: CheckCircle, title: "No black-box decisions" },
    { icon: Users, title: "Complete customer and AI guardrails" }
  ];

  const useCases = [
    "Help! I see unauthorized transactions.",
    "Can you upgrade me to Platinum?",
    "I need a new card.",
    "I can't pay my loan.",
    "I want to file a complaint.",
    "Start a fraud investigation.",
    "Submit an AML report."
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI for Financial Services",
    "description": "Automate Customer Ops. Without Sacrificing Trust. Our AI agent resolves complex customer support queries end-to-end—with speed, accuracy, and compliance built in.",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.us"
    },
    "serviceType": "AI Financial Services",
    "areaServed": "Global"
  };

  return (
    <>
      <Helmet>
        <title>AI for Financial Services | Automate Customer Ops Without Sacrificing Trust | Honest AI</title>
        <meta name="description" content="Automate complex customer support queries end-to-end with AI designed for banks, fintechs, and insurers. 40-60% resolution rates from day one with 98% CSAT." />
        <meta name="keywords" content="AI financial services, fintech AI, banking AI, customer support automation, compliance AI, fraud detection AI, financial customer service, regulatory AI" />
        
        <meta property="og:title" content="AI for Financial Services | Automate Customer Ops Without Sacrificing Trust | Honest AI" />
        <meta property="og:description" content="Automate complex customer support queries end-to-end with AI designed for financial services." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.us/ai-finserv" />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI for Financial Services | Honest AI" />
        <meta name="twitter:description" content="Automate complex customer support queries end-to-end with AI designed for financial services." />
        <meta name="twitter:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://honestai.us/ai-finserv" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        
        <section className="bg-gray-50 py-4 border-b">
          <div className="container mx-auto px-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-gray-600 font-medium">
                    AI FinServ
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section id="finserv-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" 
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
              }} 
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/70 via-[#051836]/75 to-[#0a2851]/80"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6 py-12 min-h-[calc(81vh-5rem)] flex items-center">
            {isMobile ? (
              <div className="w-full space-y-8">
                <div className={`text-center space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                  animationDelay: '0.3s'
                }}>
                  <div className="space-y-3">
                    <h1 className="text-4xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                      <span className="block">AI for Financial Services</span>
                      <span className="block animate-fade-in glow-text text-blue-400" style={{
                        animationDelay: '0.6s'
                      }}>Automate Customer Ops. Without Sacrificing Trust.</span>
                    </h1>
                  </div>
                  
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Our AI agent resolves complex customer support queries end-to-end—with speed, accuracy, and compliance built in. From fraud investigations to loan issues, it handles what others can't.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-5 animate-fade-in" style={{
                  animationDelay: '1.2s'
                }}>
                  <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full transform hover:glow-primary">
                      <span className="relative z-10">Request a Demo</span>
                    </Button>
                  </a>
                </div>
              </div>
            ) : (
              <div className={`w-full items-center`}>
                <div className="hidden md:block xl:hidden">
                  <div className="w-full space-y-8">
                    <div className={`text-center space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                      animationDelay: '0.3s'
                    }}>
                      <div className="space-y-3">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                          AI for Financial Services <span style={{
                            animationDelay: '0.6s'
                          }} className="animate-fade-in glow-text text-blue-400">Automate Customer Ops. Without Sacrificing Trust.</span>
                        </h1>
                      </div>
                      
                      <div className="space-y-5 animate-fade-in" style={{
                        animationDelay: '0.9s'
                      }}>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                          Our AI agent resolves complex customer support queries end-to-end—with speed, accuracy, and compliance built in. From fraud investigations to loan issues, it handles what others can't.
                        </p>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                        animationDelay: '1.2s'
                      }}>
                        <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                            <span className="relative z-10">Request a Demo</span>
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden xl:flex xl:justify-center xl:items-center w-full">
                  <div className={`text-center space-y-10 max-w-4xl ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
                    <div className="space-y-3">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                        AI for Financial Services <span style={{
                          animationDelay: '0.6s'
                        }} className="animate-fade-in glow-text text-blue-400">Automate Customer Ops. Without Sacrificing Trust.</span>
                      </h1>
                    </div>
                    
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                        Our AI agent resolves complex customer support queries end-to-end—with speed, accuracy, and compliance built in. From fraud investigations to loan issues, it handles what others can't.
                      </p>
                    </div>
                    
                    <div className="flex flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.2s'
                    }}>
                      <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                          <span className="relative z-10">Request a Demo</span>
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* Built for Financial Services Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Built for Financial Services. Trusted by Innovators.
                </h2>
                <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                  Designed specifically for banks, fintechs, and insurers, this AI agent goes beyond basic FAQs. It understands sensitive financial conversations and resolves them with full compliance, exceptional clarity, and customer satisfaction levels up to 98% CSAT.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-8 mb-16">
                <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-6">
                  <div className="space-y-4">
                    <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs">
                      "There's a $500 transaction I didn't make."
                    </div>
                    <div className="bg-gray-100 p-3 rounded-lg max-w-xs ml-auto text-right">
                      "Confirming a $500 card payment to QuickCash Solutions Ltd at 1:52pm?"
                    </div>
                    <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs">
                      "Yes."
                    </div>
                    <div className="bg-gray-100 p-3 rounded-lg max-w-xs ml-auto text-right">
                      "Freezing card. Securing account. Launching fraud investigation."
                    </div>
                  </div>
                </div>
                <p className="text-center mt-6 text-lg font-semibold text-gray-900">
                  That's deep automation—executed instantly and securely.
                </p>
                
                <div className="grid md:grid-cols-4 gap-6 text-center mt-8">
                  <div>
                    <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Real-time resolution</p>
                  </div>
                  <div>
                    <Zap className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">No training or configuration needed</p>
                  </div>
                  <div>
                    <CheckCircle className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Full audit trails and explainability</p>
                  </div>
                  <div>
                    <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Enterprise-grade security</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Leading FinServ Teams Choose Section */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Why Leading FinServ Teams Choose This Agent
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <Card 
                      key={index}
                      className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <CardContent className="p-8 text-center">
                        <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${feature.color} flex items-center justify-center transform transition-all duration-300 group-hover:scale-110`}>
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{feature.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* This Is Not a Chatbot Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  This Is Not a Chatbot. It's a FinOps Engine.
                </h2>
                <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                  Most AI tools handle 10–25% of support volume. Ours handles the other 75%—card upgrades, blocked accounts, complaints, fraud alerts, AML investigations, and more.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Examples it handles out-of-the-box:</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {useCases.map((useCase, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-blue-100">
                      <p className="text-gray-700 font-medium">"{useCase}"</p>
                    </div>
                  ))}
                </div>
                <p className="text-center mt-6 text-lg font-semibold text-gray-900">
                  All resolved by AI. No handoffs. No compromises.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Built with Security at the Core
                </h2>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                  Security and governance aren't an afterthought—they're the foundation.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {securityFeatures.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <Card key={index} className="bg-white/10 border-white/20 text-center p-6">
                      <CardContent className="p-4">
                        <IconComponent className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Smarter Support. Happier Customers. Cleaner Ops.
              </h2>
              <p className="text-xl text-gray-600 mb-10">
                Automate what matters—without sacrificing what matters.
              </p>
              
              <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl transform hover:glow-primary">
                  <span className="relative z-10">Try the Agent on Your Workflows</span>
                </Button>
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default AIFinServ;