
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Helmet } from 'react-helmet-async';
import { ChevronDown, HelpCircle, MessageSquare, Users, Shield } from 'lucide-react';

// Import components
import PartnershipHero from '@/components/partnerships/PartnershipHero';
import ShareAndEarn from '@/components/partnerships/ShareAndEarn';
import AffiliateSteps from '@/components/partnerships/AffiliateSteps';

const Partnerships = () => {
  const location = useLocation();
  
  useEffect(() => {
    console.log('Partnerships page mounted, React Helmet should update meta tags now');
    window.scrollTo(0, 0);
  }, [location]);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "SA Technologies Partner Program | Offshore Delivery Excellence",
    "description": "Partner with SA Technologies to bring AI-powered GCCs to your clients. Join our Partner Program and help companies scale with offshore delivery excellence.",
    "mainEntity": {
      "@type": "Organization",
      "name": "SA Technologies",
      "url": "https://www.honestai.us",
      "description": "AI-powered offshore delivery and GCC solutions company offering partnership opportunities"
    }
  };
  
  const faqItems = [
    {
      question: "What is the SA Technologies Partner Program?",
      answer: "SA Technologies' partnership program empowers you with access to AI-powered offshore delivery excellence, and deep domain expertise - helping you create greater value for your clients and expand your own service potential.",
      icon: <HelpCircle className="h-5 w-5 text-primary" />
    },
    {
      question: "How can I apply to the Partner Program?",
      answer: "To apply to the Partner Program, please visit our application form and fill out your information. We'll review your application and be in touch if we think you'd be a good fit. Once accepted, you'll get access to resources and support to help your clients with AI-powered offshore delivery.",
      icon: <MessageSquare className="h-5 w-5 text-primary" />
    },
    {
      question: "Who can apply to the Partner Program?",
      answer: "Anyone who works with clients and wants to help them leverage AI-powered offshore delivery can apply! Whether you're a consultant, agency, or service provider, we encourage you to submit your application. We're looking for partners who can help clients achieve real results with GCC solutions.",
      icon: <Users className="h-5 w-5 text-primary" />
    },
    {
      question: "What support do partners receive?",
      answer: "Partners receive comprehensive training, practical resources, co-marketing opportunities, demo support, real-time assistance, and dedicated communication channels with 24/7 access to tools that help unlock new opportunities for their clients through our offshore delivery excellence.",
      icon: <Shield className="h-5 w-5 text-primary" />
    },
    {
      question: "What are the benefits of partnering with SA Technologies?",
      answer: "Partners benefit from our AI-powered offshore delivery approach, proven GCC expertise, scalable engineering teams, and secure & compliant solutions built for businesses. You'll strengthen client relationships by offering proven offshore solutions that deliver measurable results and cost-effective scaling.",
      icon: <HelpCircle className="h-5 w-5 text-primary" />
    },
    {
      question: "How can I help SA Technologies grow?",
      answer: "You can help us through warm introductions to clients who need offshore delivery teams, identifying opportunities in your network, sharing insights to help us tailor our offerings, and promoting our capabilities in relevant conversations within your professional network.",
      icon: <MessageSquare className="h-5 w-5 text-primary" />
    }
  ];
  
  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>SA Technologies Partner Program | AI-Powered Offshore Delivery Excellence</title>
        <meta name="description" content="Join the SA Technologies Partner Program and help your clients scale with AI-powered offshore delivery excellence. Partner with us to bring GCC solutions that create measurable business impact." />
        <meta name="keywords" content="SA Technologies partner program, offshore delivery partners, GCC partnerships, AI offshore solutions, business scaling partners, technology partnerships" />
        <meta name="author" content="SA Technologies" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        
        <link rel="canonical" href="https://www.honestai.us/partnerships" />
        
        <meta property="og:site_name" content="SA Technologies" />
        <meta property="og:title" content="SA Technologies Partner Program | AI-Powered Offshore Delivery Excellence" />
        <meta property="og:description" content="Join our Partner Program and help clients scale with AI-powered offshore delivery excellence. Partner with SA Technologies to deliver GCC solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/partnerships" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="SA Technologies Partner Program - AI-powered offshore delivery excellence" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@satechnologies" />
        <meta name="twitter:creator" content="@satechnologies" />
        <meta name="twitter:title" content="SA Technologies Partner Program | AI-Powered Offshore Delivery" />
        <meta name="twitter:description" content="Join our Partner Program and help clients scale with AI-powered offshore delivery excellence." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta name="twitter:image:alt" content="SA Technologies Partner Program" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />
        
        {/* Hero Section */}
        <PartnershipHero />
        
        {/* About the Partner Program */}
        <ShareAndEarn />
        
        {/* Why You, Why Partner, How Can You Help */}
        <AffiliateSteps />
        
        {/* Enhanced FAQ Section */}
        <section id="faq-section" className="py-16 md:py-20 bg-gradient-to-br from-blue-50/20 via-background to-blue-50/20 scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12 md:mb-16">
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">
                  Frequently asked <span className="text-primary">Questions</span>
                </h2>
                <p className="text-base md:text-lg text-muted-foreground">
                  Everything you need to know about our Partner Program
                </p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg border border-blue-100/50 overflow-hidden">
                <Accordion type="single" collapsible className="w-full">
                  {faqItems.map((item, index) => (
                    <AccordionItem key={`item-${index + 1}`} value={`item-${index + 1}`} className="border-b border-blue-100/50 last:border-b-0">
                      <AccordionTrigger className="text-base md:text-lg font-medium py-6 px-6 md:px-8 hover:no-underline hover:bg-blue-50/30 transition-colors duration-200 group">
                        <div className="flex items-center gap-3 text-left">
                          <div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition-colors duration-200">
                            {item.icon}
                          </div>
                          <span className="group-hover:text-primary transition-colors duration-200">{item.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground px-6 md:px-8 pb-6 text-sm md:text-base leading-relaxed">
                        <div className="pl-11">
                          {item.answer}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </>
  );
};

export default Partnerships;
