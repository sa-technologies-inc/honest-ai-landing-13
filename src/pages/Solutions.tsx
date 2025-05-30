
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { useIsMobile } from '@/hooks/use-mobile';

// Import components
import SolutionsHero from '@/components/solutions/SolutionsHero';
import WhatWeBuild from '@/components/solutions/WhatWeBuild';
import WhereWeDeliver from '@/components/solutions/WhereWeDeliver';
import WhyItWorks from '@/components/solutions/WhyItWorks';
import AIPlatformsShowcase from '@/components/solutions/AIPlatformsShowcase';

const Solutions = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    // Always scroll to top when the solutions page is loaded
    window.scrollTo(0, 0);
  }, [location]);

  const handleTalkToExpert = () => {
    window.open('https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/', '_blank');
  };

  const handleExploreUseCases = () => {
    navigate('/case-studies');
  };
  
  return (
    <main className="min-h-screen bg-background" id="solutions-hero">
      {/* Fixed navbar with dark background for better visibility */}
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <SolutionsHero />
      
      {/* What We Build */}
      <WhatWeBuild />
      
      {/* Where We Deliver */}
      <WhereWeDeliver />
      
      {/* Why It Works */}
      <WhyItWorks />
      
      {/* AI Platforms Showcase */}
      <AIPlatformsShowcase />
      
      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-primary/5 text-center">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to build your <span className="text-primary">AI solution</span>?
            </h2>
            <p className="text-base md:text-lg text-muted-foreground mb-8">
              Let's discuss how our AI agents can transform your workflows and deliver measurable results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleTalkToExpert}
                size="lg" 
                className="rounded-full px-8"
              >
                Talk to an Expert
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={handleExploreUseCases}
                className="rounded-full px-8"
              >
                Explore Use Cases
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default Solutions;
