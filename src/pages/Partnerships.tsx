
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Partnerships = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      
      <section className="pt-32 pb-16 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Partnership Opportunities
            </h1>
            <p className="text-lg text-muted-foreground mb-12">
              Join forces with honestAI to create innovative AI solutions that drive business growth and transformation.
            </p>
            
            <div className="space-y-12">
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4">Technology Partners</h2>
                <p className="mb-4">
                  We collaborate with technology companies to integrate cutting-edge tools, platforms, and services that enhance our AI solutions.
                </p>
                <ul className="list-disc pl-6 mb-4 text-muted-foreground">
                  <li>API integrations</li>
                  <li>Technology stack compatibility</li>
                  <li>Joint solution development</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4">Consulting Partners</h2>
                <p className="mb-4">
                  Partner with us to offer AI implementation services to your clients, expanding your service portfolio with our expertise.
                </p>
                <ul className="list-disc pl-6 mb-4 text-muted-foreground">
                  <li>White-labeled AI solutions</li>
                  <li>Revenue sharing opportunities</li>
                  <li>Technical training and certification</li>
                </ul>
              </div>

              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold mb-4">Industry Partners</h2>
                <p className="mb-4">
                  We work with industry leaders to develop specialized AI solutions tailored to specific market needs and challenges.
                </p>
                <ul className="list-disc pl-6 mb-4 text-muted-foreground">
                  <li>Domain-specific AI implementations</li>
                  <li>Co-marketing opportunities</li>
                  <li>Joint market research and development</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <h3 className="text-xl font-bold mb-4">Interested in becoming a partner?</h3>
              <a 
                href="#contact" 
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              >
                Contact Us Today
              </a>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
};

export default Partnerships;
