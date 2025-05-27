
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudiesHero from '@/components/case-studies/CaseStudiesHero';
import CaseStudiesGrid from '@/components/case-studies/CaseStudiesGrid';
import CaseStudiesStats from '@/components/case-studies/CaseStudiesStats';

const CaseStudies = () => {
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
    <main className="min-h-screen" id="case-studies-hero">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <CaseStudiesHero />
      <CaseStudiesStats />
      <CaseStudiesGrid />
      <Footer />
    </main>
  );
};

export default CaseStudies;
