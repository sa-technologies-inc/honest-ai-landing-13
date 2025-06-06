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
    "description": "Serve your clients with powerful AI solutions without building in-house expertise. Partner with Honest AI to co-deliver custom AI agents across industries.",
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
        <title>Strategic AI Partnerships for Client-Serving Businesses | Honest AI</title>
        <meta name="description" content="Serve your clients with powerful AI solutions without building in-house expertise. Partner with Honest AI to co-deliver custom AI agents across industries." />
        <meta name="keywords" content="AI partner program, affiliate program, referral commissions, AI partnerships, technology partnerships, business partnerships" />
        
        <meta property="og:title" content="Bring AI to Your Clients | Honest AI Strategic Partnerships" />
        <meta property="og:description" content="You serve the clients. We build the AI. Partner with Honest AI to offer tailored AI agent solutions without needing AI capabilities in-house." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/partnerships" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bring AI to Your Clients | Honest AI Strategic Partnerships" />
        <meta name="twitter:description" content="Expand your service offering with AI. Honest AI enables you to deliver advanced, custom agents to your clients—without needing AI capabilities in-house." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.honestai.us/partnerships" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="min-h-screen">
        <Navbar />
        
        {/* Hero Section */}
        <PartnershipHero />
        
        {/* Share and Earn */}
        <ShareAndEarn />
        
        {/* How to become an Affiliate Partner */}
        <AffiliateSteps />
        
        {/* Application CTA */}
        <section className="py-16 md:py-24 bg-primary/5 text-center">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
              <div className="w-full md:w-1/2 text-left">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
                  Become an <span className="text-primary">Affiliate Partner</span>
                </h2>
                <p className="text-base md:text-lg text-muted-foreground mb-6">
                  Join our program today and start earning commissions by promoting Honest AI's 
                  products and services to your audience.
                </p>
                <a href="https://honestai.tolt.io" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" className="rounded-full px-8">
                    Get in Touch
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </div>
              
              <div className="w-full md:w-1/2">
                <div className="relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/20 rounded-2xl blur opacity-70"></div>
                  <div className="relative bg-white p-2 rounded-2xl">
                    <img src="/lovable-uploads/a5115079-df85-43a1-aa1c-5baa193a287b.png" alt="People using social media" className="w-full h-auto rounded-xl object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* FAQ Section - Above the contact form */}
        <section id="faq-section" className="py-16 md:py-24 bg-background scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-center mb-10 md:mb-16">
                Frequently asked <span className="text-primary">questions</span>
              </h2>
              
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-b border-muted">
                  <AccordionTrigger className="text-base md:text-lg font-medium py-4 md:py-6 hover:no-underline">
                    What is Affiliate Marketing?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-4 md:pb-6 text-sm md:text-base">
                    Affiliate marketing is a way for you to earn money by promoting another service. With Honest AI, 
                    if you're accepted to the Affiliate Marketing Program, you'll receive a unique share link that 
                    you can post across various places, like on your blog, social media, or website, and if people 
                    click through and make a purchase you get a commission. You'll earn a reward for every new user 
                    who signs up through your link.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-2" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    How can I apply to the Honest AI Affiliate Program?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    To apply to the Honest AI Affiliate Program, please go to the form to fill out your application 
                    with your basic information. We'll be in touch if we think you'd be a good fit. Once accepted, 
                    you'll get your affiliate link that you can use to start promoting and earning.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-3" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    Who can apply to the Honest AI Affiliate Program?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    Absolutely anyone is welcome to apply to the Affiliate Program! Whether you're a seasoned affiliate 
                    marketer or just getting started, we encourage you to submit your application here. Once your 
                    application is reviewed and approved, you'll receive a unique affiliate link that you can 
                    immediately start using to promote our product and earn commission.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-4" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    What is your referral window for someone I refer?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    Our referral window is 30 days. If a user purchase makes a purchase 30 days after the first 
                    referred visit, the conversion will no longer be tracked.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-5" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-left text-base">
                    What are the terms and conditions of the Honest AI Affiliate Program?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    Full affiliate terms are provided upon signing up through our application link, which you can access here. 
                    The terms outline the rules and expectations for participating in our Affiliate Program, 
                    including important information about payouts, promotional guidelines, and more. Should you 
                    have any questions or concerns regarding these terms, our team is always available to assist.
                  </AccordionContent>
                </AccordionItem>
                
                <AccordionItem value="item-6" className="border-b border-muted">
                  <AccordionTrigger className="font-medium py-6 hover:no-underline text-base">
                    What is the commission?
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground pb-6">
                    We offer 10% commission for the first three months a new customer you refer subscribes to Honest AI.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
        
        {/* Contact - Replace with CTA to the contact page */}
        <section id="apply-form" className="py-16 bg-primary/5 text-center scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Become Honest AI partner today!
              </h2>
              <a href="https://honestai.tolt.io" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="rounded-full px-8">
                  Get in Touch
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
