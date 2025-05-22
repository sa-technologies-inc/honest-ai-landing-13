
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import GovernmentSolutions from '@/components/GovernmentSolutions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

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
          // Calculate navbar height to adjust scroll position
          const navbarHeight = document.querySelector('header')?.offsetHeight || 0;
          const elementPosition = element.getBoundingClientRect().top + window.scrollY;
          
          // Scroll with offset for navbar
          window.scrollTo({
            top: elementPosition - navbarHeight - 20, // Extra 20px for padding
            behavior: 'smooth'
          });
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
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <Hero />
      <Services />
      <Process />
      <GovernmentSolutions />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
