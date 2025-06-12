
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
    // Debug: Log when meta tags should be updated
    console.log('Partnerships page mounted, React Helmet should update meta tags now');
    
    // Always scroll to top when the partnerships page is loaded
    window.scrollTo(0, 0);
  }, [location]);

  // Debug: Log current meta tags
  useEffect(() => {
    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      console.log('Partnerships page - Current title:', title);
      console.log('Partnerships page - Current meta description:', description);
      console.log('Partnerships page - Current OG title:', ogTitle);
      console.log('Partnerships page - Current OG image:', ogImage);
    }, 100);
  }, []);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "AI Partner Program | Honest AI",
    "description": "Partner with Honest AI to bring AI automation to your clients. Join our Partner Program and help clients achieve real results with trusted AI Agent solutions.",
    "mainEntity": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us",
      "description": "AI consulting and development company offering partnership opportunities"
    }
  };
  
  const faqItems = [
    {
      question: "What is the Honest AI Partner Program?",
      answer: "The Honest AI Partner Program helps you connect your clients with trusted AI Agent solutions that boost efficiency and support growth. As a partner, you play a key role in helping your clients succeed by referring our AI-powered automation services that create measurable impact.",
      icon: <HelpCircle className="h-5 w-5 text-primary" />
    },
    {
      question: "How can I apply to the Partner Program?",
      answer: "To apply to the Partner Program, please visit our application form and fill out your information. We'll review your application and be in touch if we think you'd be a good fit. Once accepted, you'll get access to resources and support to help your clients with AI automation.",
      icon: <MessageSquare className="h-5 w-5 text-primary" />
    },
    {
      question: "Who can apply to the Partner Program?",
      answer: "Anyone who works with clients and wants to help them leverage AI automation can apply! Whether you're a consultant, agency, or service provider, we encourage you to submit your application. We're looking for partners who can help clients achieve real results with AI.",
      icon: <Users className="h-5 w-5 text-primary" />
    },
    {
      question: "What support do partners receive?",
      answer: "Partners receive comprehensive training, practical resources, co-marketing opportunities, demo support, real-time assistance, and dedicated communication channels with 24/7 access to tools that help unlock new opportunities for their clients.",
      icon: <Shield className="h-5 w-5 text-primary" />
    },
    {
      question: "What are the benefits of partnering with Honest AI?",
      answer: "Partners benefit from our straight-talk approach, proven delivery record, fast turnaround (idea to live AI Agent in under a month), and secure & compliant solutions built for businesses that take security seriously. You'll strengthen client relationships by offering proven AI solutions that deliver measurable results.",
      icon: <HelpCircle className="h-5 w-5 text-primary" />
    },
    {
      question: "How quickly can clients see results?",
      answer: "We pride ourselves on fast turnaround times. Clients can go from idea to live AI Agent in under a month, helping them achieve faster, smarter growth through AI automation.",
      icon: <MessageSquare className="h-5 w-5 text-primary" />
    }
  ];
  
  return (
    <>
      <Helmet prioritizeSeoTags>
        <title>AI Partner Program | Help Clients Scale with AI Automation | Honest AI</title>
        <meta name="description" content="Join the Honest AI Partner Program and help your clients achieve real results with AI automation. Earn while delivering trusted AI solutions that create measurable business impact in weeks, not months." />
        <meta name="keywords" content="AI partner program, AI reseller program, AI automation partners, business consulting partners, AI referral program, technology partnerships" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        
        <link rel="canonical" href="https://www.honestai.us/partnerships" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="AI Partner Program | Help Clients Scale with AI Automation | Honest AI" />
        <meta property="og:description" content="Join our Partner Program and help clients achieve real results with AI automation. Earn while delivering trusted solutions that create measurable business impact." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/partnerships" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI Partner Program - Help clients scale with AI automation" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="AI Partner Program | Help Clients Scale with AI Automation" />
        <meta name="twitter:description" content="Join our Partner Program and help clients achieve real results with AI automation. Earn while delivering trusted solutions." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta name="twitter:image:alt" content="Honest AI Partner Program" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />
        
        {/* Hero Section */}
        <PartnershipHero />
        
        {/* What is the Honest AI Partner Program */}
        <ShareAndEarn />
        
        {/* We're Here to Help & Why Partner With Us */}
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
