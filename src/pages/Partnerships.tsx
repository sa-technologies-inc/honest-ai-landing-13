import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ChevronRight, Link as LinkIcon, BarChart3, Users, Check, ArrowRight } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Import components
import PartnershipHero from '@/components/partnerships/PartnershipHero';
import ShareAndEarn from '@/components/partnerships/ShareAndEarn';
import AffiliateSteps from '@/components/partnerships/AffiliateSteps';

const Partnerships = () => {
  // For form validation
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();
  
  useEffect(() => {
    // Always scroll to top when the partnerships page is loaded
    window.scrollTo(0, 0);
  }, [location]);
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Strategic AI Partnerships | Honest AI",
    "description": "Partner with Honest AI to bring AI automation to your clients. Join our Partner Program and help clients achieve real results with trusted AI Agent solutions.",
    "mainEntity": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us",
      "description": "AI consulting and development company offering partnership opportunities"
    }
  };

  return (
    <>
      <Helmet>
        <title>AI Partner Program - Help Clients Scale with AI | Honest AI</title>
        <meta name="description" content="Partner with Honest AI to bring AI automation to your clients. Join our Partner Program and help clients achieve real results with trusted AI Agent solutions." />
        <link rel="canonical" href="https://www.honestai.us/partnerships" />
        <meta property="og:title" content="AI Partner Program - Help Clients Scale with AI | Honest AI" />
        <meta property="og:description" content="Looking to bring AI automation to your clients? Partner with us and make it happen! Join the AI revolution while earning." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/partnerships" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Partner Program - Help Clients Scale with AI | Honest AI" />
        <meta name="twitter:description" content="Partner with Honest AI to deliver AI automation solutions to your clients. Earn while helping them achieve real results." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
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
        
        {/* Application CTA */}
        <section className="py-16 md:py-24 bg-primary/5 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
              <div className="w-full md:w-1/2 text-left">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
                  Apply to our <span className="text-primary">Partner Program</span>
                </h2>
                <p className="text-base md:text-lg text-muted-foreground mb-6">
                  Join our program today and start helping your clients achieve real results with 
                  trusted AI automation solutions.
                </p>
                <a href="https://honestai.tolt.io/login" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full px-8">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>
              
              <div className="w-full md:w-1/2">
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/20 rounded-2xl blur opacity-70"></div>
                  <div className="relative bg-white p-2 rounded-2xl">
                    <img src="/lovable-uploads/a5115079-df85-43a1-aa1c-5baa193a287b.png" alt="People collaborating on AI solutions" className="w-full h-auto rounded-xl object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* FAQ Section - Keep existing FAQ content */}
        <section id="faq-section" className="py-16 md:py-24 bg-background scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-center mb-10 md:mb-16">
                Frequently asked <span className="text-primary">questions</span>
              </h2>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-b border-muted">
                  <AccordionTrigger className="text-base md:text-lg font-medium py-4 md:py-6 hover:no-underline">
                    What is the Honest AI Partner Program?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 md:pb-6 text-sm md:text-base">
                    The Honest AI Partner Program helps you connect your clients with trusted AI Agent solutions 
                    that boost efficiency and support growth. As a partner, you play a key role in helping your 
                    clients succeed by referring our AI-powered automation services that create measurable impact.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    How can I apply to the Partner Program?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    To apply to the Partner Program, please visit our application form and fill out your information. 
                    We'll review your application and be in touch if we think you'd be a good fit. Once accepted, 
                    you'll get access to resources and support to help your clients with AI automation.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    Who can apply to the Partner Program?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    Anyone who works with clients and wants to help them leverage AI automation can apply! 
                    Whether you're a consultant, agency, or service provider, we encourage you to submit your 
                    application. We're looking for partners who can help clients achieve real results with AI.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    What support do partners receive?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    Partners receive comprehensive training, practical resources, co-marketing opportunities, 
                    demo support, real-time assistance, and dedicated communication channels with 24/7 access 
                    to tools that help unlock new opportunities for their clients.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    What are the benefits of partnering with Honest AI?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    Partners benefit from our straight-talk approach, proven delivery record, fast turnaround 
                    (idea to live AI Agent in under a month), and secure & compliant solutions built for 
                    businesses that take security seriously. You'll strengthen client relationships by offering 
                    proven AI solutions that deliver measurable results.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-6" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-base">
                    How quickly can clients see results?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    We pride ourselves on fast turnaround times. Clients can go from idea to live AI Agent 
                    in under a month, helping them achieve faster, smarter growth through AI automation.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
        
        {/* Contact - Final CTA */}
        <section id="apply-form" className="py-16 bg-primary/5 text-center scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Ready to Partner with Us?
              </h2>
              <a href="https://honestai.tolt.io/login" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full px-8">
                  Apply Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </a>
            </div>
          </div>
        </section>
        
        <Footer />
      </div>
    </>
  );
};

export default Partnerships;
