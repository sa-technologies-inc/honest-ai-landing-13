
import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Contact from '@/components/Contact';
import { Link } from 'react-router-dom';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ChevronRight, Link as LinkIcon, BarChart3, Users, Check } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Partnerships = () => {
  // For form validation
  const [isSubmitting, setIsSubmitting] = useState(false);
  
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
      {/* Fixed navbar - now with a dark background for better visibility */}
      <div className="bg-[#111827] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section - Updated to use blue instead of pink/purple */}
      <section className="relative py-32 overflow-hidden bg-[#111827]">
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="w-full md:w-1/2 space-y-8 animate-fade-in text-white">
              <h1 className="text-6xl md:text-7xl font-display font-bold">
                Join the <span className="text-primary">Honest AI</span> <br />
                Affiliate Program
              </h1>
              
              <p className="text-xl text-gray-300 mb-10 max-w-lg">
                Be a part of our Affiliate Marketing Program and earn a commission on every 
                new customer that uses your referral link.
              </p>
              
              <Button 
                onClick={() => document.getElementById('apply-form')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-primary/90 text-white px-8 py-6 rounded-md text-lg h-auto"
              >
                Apply now
              </Button>
            </div>
            
            <div className="w-full md:w-1/2 flex justify-center">
              <div className="relative w-full max-w-xl">
                <img 
                  src="/lovable-uploads/1764481b-1418-4499-909c-71830836689a.png" 
                  alt="Woman smiling while using a phone" 
                  className="rounded-2xl w-full object-cover shadow-xl"
                />
                {/* Referral link badge - positioned to be partly on the image */}
                <div className="absolute top-1/4 -right-10 transform translate-x-1/5 bg-white py-2 px-4 rounded-full shadow-lg flex items-center gap-2 animate-float">
                  <LinkIcon className="h-5 w-5 text-primary" />
                  <span className="text-primary font-medium">Referral link</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Share and Earn - Updated with image on left, content on right */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-center mb-24">
            <span className="text-primary">Share</span> and <span className="text-primary">earn</span>
          </h2>
          
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Image section - now on the left */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative w-full h-[500px] rounded-lg overflow-hidden">
                <img 
                  src="/placeholder.svg" 
                  alt="Woman sharing content on social media" 
                  className="w-full h-full object-cover"
                />
                {/* Share link badge */}
                <div className="absolute top-1/4 right-0 transform translate-x-1/2 bg-white py-2 px-4 rounded-full shadow-lg flex items-center gap-2 animate-float">
                  <LinkIcon className="h-5 w-5 text-primary" />
                  <span className="text-primary font-medium">Share link</span>
                </div>
              </div>
            </div>
            
            {/* Content section - now on the right */}
            <div className="w-full lg:w-1/2 space-y-16">
              <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
                <div className="bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <LinkIcon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Earn on your own time</h3>
                <p className="text-muted-foreground">
                  Promote whenever it's convenient for you. Just share your unique link when you post 
                  and earn on every new customer you bring to Honest AI. Your schedule, your profits.
                </p>
              </div>
              
              <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
                <div className="bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Share more, earn more</h3>
                <p className="text-muted-foreground">
                  Turn your love of Honest AI into easy earnings. With your affiliate link, 
                  the more you share, the more you grow. Watch the rewards roll in.
                </p>
              </div>
              
              <div className="space-y-6 transform hover:scale-105 transition-all duration-300">
                <div className="bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <BarChart3 className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Track your growth</h3>
                <p className="text-muted-foreground">
                  Know exactly how much you're earning in real time. See insights into what's 
                  driving your success so you can maximize your growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* How to become an Affiliate Partner */}
      <section className="py-24 bg-secondary/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-center mb-16">
            How to become an <span className="text-primary">Affiliate Partner</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <Card className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="relative h-48">
                <img 
                  src="/placeholder.svg" 
                  alt="Application form" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mb-2">
                      <span className="text-primary-foreground text-lg font-bold">1</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-4">Apply</h3>
                <p className="text-muted-foreground">
                  Share some basic information, we'll review your application and get in touch if you're the right fit.
                </p>
                <ul className="mt-4 space-y-2 text-left">
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2" />
                    <span>Quick application process</span>
                  </li>
                  <li className="flex items-center">
                    <Check className="h-5 w-5 text-primary mr-2" />
                    <span>No complex requirements</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="relative h-48">
                <img 
                  src="/placeholder.svg" 
                  alt="Referral link sharing" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mb-2">
                      <span className="text-primary-foreground text-lg font-bold">2</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-4">Promote</h3>
                <p className="text-muted-foreground mb-6">
                  If you're approved, you'll get a unique link you can share with your audience.
                </p>
                <div className="bg-white shadow-lg p-3 px-5 rounded-full inline-flex items-center gap-2 mx-auto">
                  <LinkIcon className="h-4 w-4 text-primary" />
                  <span className="text-sm text-primary font-medium">Your Referral Link</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
              <div className="relative h-48">
                <img 
                  src="/placeholder.svg" 
                  alt="Commission earnings" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                  <div className="p-4">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center mb-2">
                      <span className="text-primary-foreground text-lg font-bold">3</span>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6 text-center">
                <h3 className="text-xl font-bold mb-4">Earn</h3>
                <p className="text-muted-foreground mb-6">
                  You'll earn 10% recurring commission for every new customer you bring to Honest AI.
                </p>
                <div className="bg-green-50 text-green-700 p-2 px-4 rounded-full inline-flex items-center gap-2 mx-auto">
                  <span className="text-xs font-medium">3 referrals accepted!</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      
      {/* Application CTA */}
      <section className="py-24 bg-primary/5 text-center">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 max-w-5xl mx-auto">
            <div className="w-full md:w-1/2 text-left">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Become an <span className="text-primary">Affiliate Partner</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Join our program today and start earning commissions by promoting Honest AI's 
                products and services to your audience.
              </p>
              
              <div className="animate-fade-in">
                <a 
                  href="#apply-form" 
                  className="inline-flex h-14 items-center justify-center rounded-full bg-primary px-10 text-lg font-medium text-primary-foreground shadow-lg transition-all duration-300 hover:bg-primary/90 hover:shadow-xl hover:scale-105"
                >
                  Apply Now
                </a>
              </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/30 to-primary/20 rounded-2xl blur opacity-70"></div>
                <div className="relative bg-white p-2 rounded-2xl">
                  <img 
                    src="/placeholder.svg" 
                    alt="Partnership illustration" 
                    className="w-full h-auto rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Contact Form */}
      <section id="apply-form" className="scroll-mt-20">
        <Contact />
      </section>
      
      {/* FAQ Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16">
              Frequently asked <span className="text-primary">questions</span>
            </h2>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-b border-muted">
                <AccordionTrigger className="text-lg font-medium py-6 hover:no-underline">
                  What is Affiliate Marketing?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  Affiliate marketing is a way for you to earn money by promoting another service. With Honest AI, 
                  if you're accepted to the Affiliate Marketing Program, you'll receive a unique share link that 
                  you can post across various places, like on your blog, social media, or website, and if people 
                  click through and make a purchase you get a commission. You'll earn a reward for every new user 
                  who signs up through your link.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="border-b border-muted">
                <AccordionTrigger className="text-lg font-medium py-6 hover:no-underline">
                  How can I apply to the Honest AI Affiliate Program?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  To apply to the Honest AI Affiliate Program, please go to the form to fill out your application 
                  with your basic information. We'll be in touch if we think you'd be a good fit. Once accepted, 
                  you'll get your affiliate link that you can use to start promoting and earning.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="border-b border-muted">
                <AccordionTrigger className="text-lg font-medium py-6 hover:no-underline">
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
                <AccordionTrigger className="text-lg font-medium py-6 hover:no-underline">
                  What is your referral window for someone I refer?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-6">
                  Our referral window is 30 days. If a user purchase makes a purchase 30 days after the first 
                  referred visit, the conversion will no longer be tracked.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-5" className="border-b border-muted">
                <AccordionTrigger className="text-lg font-medium py-6 hover:no-underline">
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
                <AccordionTrigger className="text-lg font-medium py-6 hover:no-underline">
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
      
      <Footer />
    </main>
  );
};

export default Partnerships;
