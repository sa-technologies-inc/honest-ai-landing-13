
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Benefits from '@/components/Benefits';
import Services from '@/components/Services';
import Process from '@/components/Process';
import ProvenTrackRecord from '@/components/ProvenTrackRecord';
import Testimonials from '@/components/Testimonials';
import CEOCorner from '@/components/CEOCorner';
import BlogInsights from '@/components/BlogInsights';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Features from '@/components/Features';

const Index = () => {
  const location = useLocation();
  const initialRender = useRef(true);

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
    } else if (initialRender.current) {
      // Scroll to top on initial page load
      window.scrollTo(0, 0);
      initialRender.current = false;
    }
  }, [location]);

  return (
    <main className="min-h-screen" id="index-hero">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <Hero />
      <ProvenTrackRecord />
      <Benefits />
      <Features />
      <Services />
      <Process />
      <CEOCorner />
      <Testimonials />
      <BlogInsights />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
