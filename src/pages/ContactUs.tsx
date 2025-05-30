
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ContactUs = () => {
  const location = useLocation();

  useEffect(() => {
    // Check if we have a section to scroll to from navigation state
    if (location.state && location.state.scrollToId) {
      const sectionId = location.state.scrollToId;
      const element = document.getElementById(sectionId);
      
      if (element) {
        // Add a small delay to ensure the page is fully loaded
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      
      // Clear the state to prevent scrolling on refresh
      window.history.replaceState({}, document.title);
    } else {
      // Scroll to top on initial page load
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <main className="min-h-screen bg-background">
      {/* Fixed navbar with dark background */}
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <section id="contact-hero" className="py-20 md:py-32 bg-[#051836] text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-8">
              Have questions about our AI solutions? We're here to help you navigate the possibilities
              and find the right approach for your organization.
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Form */}
      <Contact />
      
      <Footer />
    </main>
  );
};

export default ContactUs;
