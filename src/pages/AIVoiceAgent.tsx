import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mic, Clock, Zap, Settings, TrendingUp, Shield, CheckCircle, Users, Home, Phone, Calendar, FileText, Monitor, User, Globe, Briefcase, Scale } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const AIVoiceAgent = () => {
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
      title: "Rapid Deployment",
      description: "Go live in 24 hours—faster than any other voice solution on the market.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Settings,
      title: "No-Code Simplicity",
      description: "Built for business users. Launch without engineering help.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: TrendingUp,
      title: "Deep Integration",
      description: "Connect to the tools you already use to ensure smooth operations.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Zap,
      title: "Measurable ROI",
      description: "Reduce call center overhead, boost resolution rates, and improve customer satisfaction.",
      color: "from-blue-500 to-blue-600"
    }
  ];

  const industries = [
    {
      icon: TrendingUp,
      title: "Marketing",
      description: "Automate lead qualification, campaign responses, and meeting scheduling."
    },
    {
      icon: Users,
      title: "Healthcare",
      description: "Support appointment scheduling, insurance checks, and prescription refills."
    },
    {
      icon: Shield,
      title: "Financial Services",
      description: "Handle balance inquiries, fraud alerts, and payment processing securely."
    },
    {
      icon: Briefcase,
      title: "Real Estate",
      description: "Streamline property inquiries, viewing appointments, and maintenance requests."
    },
    {
      icon: Monitor,
      title: "IT Support",
      description: "Automate password resets, software requests, and system updates."
    },
    {
      icon: User,
      title: "Human Resources",
      description: "Simplify onboarding, PTO tracking, and candidate screening."
    },
    {
      icon: Globe,
      title: "Travel & Hospitality",
      description: "Manage reservations, check-ins, itinerary changes, and concierge requests."
    },
    {
      icon: Shield,
      title: "Government Services",
      description: "Automate service requests, permit applications, and public record access."
    },
    {
      icon: Scale,
      title: "Legal Services",
      description: "Streamline client intake, court date verification, and billing queries."
    }
  ];

  const faqs = [
    {
      question: "What is the voice assistant, and how does it work?",
      answer: "It's an AI-powered voice solution that automates routine calls and complex workflows using natural conversation. It supports dozens of industry-specific tasks out-of-the-box."
    },
    {
      question: "How can this help my business?",
      answer: "It frees up your team from repetitive calls, improves responsiveness, and lowers support costs—without compromising experience."
    },
    {
      question: "Can it integrate with our systems?",
      answer: "Yes. The assistant connects with your existing CRMs, ERPs, helpdesk, scheduling, and more."
    },
    {
      question: "What about data security?",
      answer: "All voice interactions are encrypted and handled with strict compliance standards. No data is used for training without consent."
    },
    {
      question: "What does it cost?",
      answer: "Pricing is tailored based on usage, integration depth, and industry requirements. Contact us for a detailed breakdown."
    },
    {
      question: "How do I get started?",
      answer: "You can launch a test version without a credit card and schedule a proof-of-concept session with our team."
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Voice Assistant",
    "description": "24/7 Voice Automation That Actually Works. Deploy a custom voice assistant tailored to your business—no coding required, no long onboarding.",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.us"
    },
    "serviceType": "AI Voice Assistant",
    "areaServed": "Global"
  };

  return (
    <>
      <Helmet>
        <title>AI Voice Assistant | 24/7 Voice Automation That Actually Works | Honest AI</title>
        <meta name="description" content="Deploy a custom voice assistant tailored to your business in 24 hours. No coding required, reduce support costs by 60%, never miss another customer call again." />
        <meta name="keywords" content="AI voice assistant, voice automation, conversational AI, business voice assistant, customer service AI, phone automation, voice AI, call center automation" />
        
        <meta property="og:title" content="AI Voice Assistant | 24/7 Voice Automation That Actually Works | Honest AI" />
        <meta property="og:description" content="Deploy a custom voice assistant tailored to your business in 24 hours." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.us/ai-voice-agent" />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Voice Assistant | Honest AI" />
        <meta name="twitter:description" content="Deploy a custom voice assistant tailored to your business in 24 hours." />
        <meta name="twitter:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://honestai.us/ai-voice-agent" />
        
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
                    AI Voice Agent
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section id="voice-agent-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" 
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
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
                      <span className="block">AI Voice Assistant</span>
                      <span className="block animate-fade-in glow-text text-blue-400" style={{
                        animationDelay: '0.6s'
                      }}>24/7 Voice Automation That Actually Works</span>
                    </h1>
                  </div>
                  
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Deploy a custom voice assistant tailored to your business—no coding required, no long onboarding. Go live in 24 hours, reduce support costs by up to 60%, and never miss another customer call again.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-5 animate-fade-in" style={{
                  animationDelay: '1.2s'
                }}>
                  <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full transform hover:glow-primary">
                      <span className="relative z-10">See the Assistant in Action</span>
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
                          AI Voice Assistant <span style={{
                            animationDelay: '0.6s'
                          }} className="animate-fade-in glow-text text-blue-400">24/7 Voice Automation That Actually Works</span>
                        </h1>
                      </div>
                      
                      <div className="space-y-5 animate-fade-in" style={{
                        animationDelay: '0.9s'
                      }}>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                          Deploy a custom voice assistant tailored to your business—no coding required, no long onboarding. Go live in 24 hours, reduce support costs by up to 60%, and never miss another customer call again.
                        </p>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                        animationDelay: '1.2s'
                      }}>
                        <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                            <span className="relative z-10">See the Assistant in Action</span>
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
                        AI Voice Assistant <span style={{
                          animationDelay: '0.6s'
                        }} className="animate-fade-in glow-text text-blue-400">24/7 Voice Automation That Actually Works</span>
                      </h1>
                    </div>
                    
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                        Deploy a custom voice assistant tailored to your business—no coding required, no long onboarding. Go live in 24 hours, reduce support costs by up to 60%, and never miss another customer call again.
                      </p>
                    </div>
                    
                    <div className="flex flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.2s'
                    }}>
                      <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                          <span className="relative z-10">See the Assistant in Action</span>
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* Conversational AI Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Conversational AI. Built for Business. Ready in a Day.
                </h2>
                <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                  Our AI voice assistant handles customer service calls end-to-end—qualifying leads, resolving support issues, scheduling appointments, checking order status, and more. Designed for speed, built for scale, and integrated with your existing systems.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <Settings className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Cut customer service costs by up to 60%</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <Phone className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Provide 24/7 phone support with seamless human handoff</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <Settings className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Integrate with your CRM, ticketing, and back-end tools</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <Zap className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Launch on your website or app—without writing a single line of code</h3>
                  </CardContent>
                </Card>
              </div>

              <div className="text-center bg-gray-50 rounded-lg p-8">
                <p className="text-lg text-gray-700 mb-4">Test before going live. No credit card required.</p>
                <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl transform hover:glow-primary">
                    <span className="relative z-10">Request a Demo</span>
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  How It Works
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Get a fully functional AI voice assistant in 3 simple steps:
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                      1
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Define your workflows and common scenarios</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                      2
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Configure the assistant—no technical team needed</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8 text-center">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold">
                      3
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Deploy across phone, web, and mobile in under 24 hours</h3>
                  </CardContent>
                </Card>
              </div>
              
              <div className="text-center">
                <p className="text-lg text-gray-700">Our team will guide you through setup, testing, and go-live.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Use Cases Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Built for Real Business Use Cases
                </h2>
                <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                  Whether you're a startup or a large enterprise, our voice assistant is designed to drive efficiency and improve customer experience across industries:
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {industries.map((industry, index) => {
                  const IconComponent = industry.icon;
                  return (
                    <Card 
                      key={index}
                      className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50"
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <CardContent className="p-8">
                        <div className="w-16 h-16 mb-6 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110">
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{industry.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{industry.description}</p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Why Teams Choose Section */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Why Teams Choose Our Voice Assistant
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

        {/* FAQ Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Frequently Asked Questions
                </h2>
              </div>
              
              <div className="space-y-8">
                {faqs.map((faq, index) => (
                  <Card key={index} className="border border-gray-200 shadow-sm">
                    <CardHeader>
                      <CardTitle className="text-xl text-gray-900">{faq.question}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                Want to See It in Action?
              </h2>
              
              <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl transform hover:glow-primary">
                  <span className="relative z-10">Schedule a Call</span>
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

export default AIVoiceAgent;
