
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChevronRight, Link as LinkIcon, BarChart3, Users, Check } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

// Import components
import PartnershipHero from '@/components/partnerships/PartnershipHero';
import ShareAndEarn from '@/components/partnerships/ShareAndEarn';
import AffiliateSteps from '@/components/partnerships/AffiliateSteps';

const Partnerships = () => {
  // For form validation
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    // Check if we have a section to scroll to from navigation state
    if (location.state && location.state.scrollToId) {
      const element = document.getElementById(location.state.scrollToId);
      if (element) {
        const navbarHeight = document.querySelector('header')?.offsetHeight || 0;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        
        // Add a small delay to ensure the page is fully loaded
        setTimeout(() => {
          window.scrollTo({
            top: elementPosition - navbarHeight - 20, // Extra 20px for padding
            behavior: 'smooth'
          });
        }, 100);
      }
      
      // Clear the state to prevent scrolling on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);
  
  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      document.getElementById('contactForm')?.scrollIntoView({ behavior: 'smooth' });
    }, 1000);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Fixed navbar with dark background for better visibility */}
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <PartnershipHero />
      
      {/* Share and Earn */}
      <ShareAndEarn />
      
      {/* How to become an Affiliate Partner */}
      <AffiliateSteps />
      
      {/* Application CTA */}
      <section className="py-16 sm:py-20 md:py-24 bg-primary/5 text-center">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-8 max-w-5xl mx-auto">
            <div className="w-full md:w-1/2 text-center md:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4 sm:mb-6">
                Become an <span className="text-primary">Affiliate Partner</span>
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 max-w-2xl mx-auto md:mx-0">
                Join our program today and start earning commissions by promoting Honest AI's 
                products and services to your audience.
              </p>
            </div>
            
            <div className="w-full md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/20 rounded-2xl blur opacity-70"></div>
                <div className="relative bg-white p-2 rounded-2xl">
                  <img 
                    src="/lovable-uploads/a5115079-df85-43a1-aa1c-5baa193a287b.png" 
                    alt="People using social media" 
                    className="w-full h-auto rounded-xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* FAQ Section - Above the contact form */}
      <section id="faq-section" className="py-16 sm:py-20 md:py-24 bg-background scroll-mt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-center mb-8 sm:mb-12 md:mb-16">
              Frequently asked <span className="text-primary">questions</span>
            </h2>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b border-muted">
                <AccordionTrigger className="text-base sm:text-lg font-medium py-4 sm:py-6 hover:no-underline">
                  What is Affiliate Marketing?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  Affiliate marketing is a way for you to earn money by promoting another service. With Honest AI, 
                  if you're accepted to the Affiliate Marketing Program, you'll receive a unique share link that 
                  you can post across various places, like on your blog, social media, or website, and if people 
                  click through and make a purchase you get a commission. You'll earn a reward for every new user 
                  who signs up through your link.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="border-b border-muted">
                <AccordionTrigger className="text-base sm:text-lg font-medium py-4 sm:py-6 hover:no-underline">
                  How can I apply to the Honest AI Affiliate Program?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  To apply to the Honest AI Affiliate Program, please go to the form to fill out your application 
                  with your basic information. We'll be in touch if we think you'd be a good fit. Once accepted, 
                  you'll get your affiliate link that you can use to start promoting and earning.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="border-b border-muted">
                <AccordionTrigger className="text-base sm:text-lg font-medium py-4 sm:py-6 hover:no-underline">
                  Who can apply to the Honest AI Affiliate Program?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  Absolutely anyone is welcome to apply to the Affiliate Program! Whether you're a seasoned affiliate 
                  marketer or just getting started, we encourage you to submit your application here. Once your 
                  application is reviewed and approved, you'll receive a unique affiliate link that you can 
                  immediately start using to promote our product and earn commission.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4" className="border-b border-muted">
                <AccordionTrigger className="text-base sm:text-lg font-medium py-4 sm:py-6 hover:no-underline">
                  What is your referral window for someone I refer?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  Our referral window is 30 days. If a user purchase makes a purchase 30 days after the first 
                  referred visit, the conversion will no longer be tracked.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-5" className="border-b border-muted">
                <AccordionTrigger className="text-base sm:text-lg font-medium py-4 sm:py-6 hover:no-underline">
                  What are the terms and conditions of the Honest AI Affiliate Program?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  Full affiliate terms are provided upon signing up through our application link, which you can access here. 
                  The terms outline the rules and expectations for participating in our Affiliate Program, 
                  including important information about payouts, promotional guidelines, and more. Should you 
                  have any questions or concerns regarding these terms, our team is always available to assist.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-6" className="border-b border-muted">
                <AccordionTrigger className="text-base sm:text-lg font-medium py-4 sm:py-6 hover:no-underline">
                  What is the commission?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 sm:pb-6 text-sm sm:text-base">
                  We offer 10% commission for the first three months a new customer you refer subscribes to Honest AI.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>
      
      {/* Contact Form - Now below FAQ with no introduction text */}
      <section id="apply-form" className="scroll-mt-20">
        <Contact />
      </section>
      
      <Footer />
    </main>
  );
};

export default Partnerships;
