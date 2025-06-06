import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const Banking = () => {
  const location = useLocation();
  const initialRender = useRef(true);

  useEffect(() => {
    if (location.state && location.state.scrollToId) {
      const sectionId = location.state.scrollToId;
      const element = document.getElementById(sectionId);
      
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      
      window.history.replaceState({}, document.title);
    } else if (initialRender.current) {
      window.scrollTo(0, 0);
      initialRender.current = false;
    }
  }, [location]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Solutions for Banking Industry",
    "description": "Custom AI agents for banking automation, compliance, lending, and customer service",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "serviceType": "AI Development for Banking"
  };

  return (
    <>
      <Helmet>
        <title>AI Agents for Banking | Automate Compliance, Lending & Support | Honest AI</title>
        <meta name="description" content="Build intelligent agents for fraud detection, KYC automation, client onboarding, underwriting and virtual banking support with Honest AI." />
        <link rel="canonical" href="https://www.honestai.us/industries/banking" />
        
        <meta property="og:title" content="AI Agents for Banking | Automate Compliance, Lending & Support" />
        <meta property="og:description" content="Honest AI creates secure, industry-ready AI agents to optimize operations across banking workflows—risk, onboarding, fraud detection, and customer service." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/industries/banking" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="AI Agents for Banking | Automate Compliance, Lending & Support" />
        <meta name="twitter:description" content="Deploy custom-built AI agents for financial workflows—KYC, support, document processing, and fraud detection—powered by Honest AI." />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen" id="banking-hero">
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
                    Banking
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section className="bg-[#051836] text-white py-20 md:py-32">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                AI Solutions for the <span className="text-primary">Banking</span> Industry
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Transform banking operations with AI agents for fraud detection, KYC automation, and enhanced customer support.
              </p>
            </div>
          </div>
        </section>
        
        {/* AI Solutions */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
                Key AI Solutions for Banking
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Fraud Detection */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Fraud Detection</h3>
                  <p className="text-muted-foreground">
                    Detect and prevent fraudulent activities in real-time using AI-powered anomaly detection.
                  </p>
                </div>
                
                {/* KYC Automation */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">KYC Automation</h3>
                  <p className="text-muted-foreground">
                    Automate Know Your Customer (KYC) processes to streamline onboarding and ensure compliance.
                  </p>
                </div>
                
                {/* Client Onboarding */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Client Onboarding</h3>
                  <p className="text-muted-foreground">
                    Enhance client onboarding with AI-driven automation, reducing time and improving customer experience.
                  </p>
                </div>
                
                {/* Underwriting Analysis */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Underwriting Analysis</h3>
                  <p className="text-muted-foreground">
                    Improve underwriting accuracy and efficiency with AI-powered analysis of financial data.
                  </p>
                </div>
                
                {/* Virtual Banking Support */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Virtual Banking Support</h3>
                  <p className="text-muted-foreground">
                    Provide 24/7 virtual banking support with AI agents, enhancing customer satisfaction and reducing operational costs.
                  </p>
                </div>
                
                {/* Compliance Monitoring */}
                <div className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Compliance Monitoring</h3>
                  <p className="text-muted-foreground">
                    Ensure regulatory compliance with AI agents that monitor transactions and identify potential violations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Benefits Section */}
        <section className="py-16 md:py-24 bg-primary/5">
          <div className="container mx-auto px-6">
            <div className="max-w-5xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
                Benefits of AI in Banking
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Increased Efficiency */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Increased Efficiency</h3>
                  <p className="text-muted-foreground">
                    Automate repetitive tasks and streamline operations, freeing up staff to focus on strategic initiatives.
                  </p>
                </div>
                
                {/* Enhanced Accuracy */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Enhanced Accuracy</h3>
                  <p className="text-muted-foreground">
                    Reduce errors and improve decision-making with AI-powered analysis and insights.
                  </p>
                </div>
                
                {/* Improved Customer Experience */}
                <div className="bg-white border border-border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <h3 className="text-xl font-semibold mb-3">Improved Customer Experience</h3>
                  <p className="text-muted-foreground">
                    Provide personalized and responsive customer service with AI-driven virtual assistants and chatbots.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Ready to Transform Your Banking Operations with AI?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Contact us today to discuss your specific needs and explore how our AI solutions can help your bank thrive.
              </p>
              <Link to="/contact">
                <button className="bg-primary text-white py-3 px-8 rounded-full font-semibold hover:bg-primary/90 transition-colors duration-300">
                  Get in Touch
                </button>
              </Link>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
};

export default Banking;
