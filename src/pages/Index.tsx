
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProvenTrackRecord from '@/components/ProvenTrackRecord';
import Industries from '@/components/Industries';
import Services from '@/components/Services';
import Process from '@/components/Process';
import EnterpriseAgents from '@/components/EnterpriseAgents';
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
    // Debug: Log when meta tags should be updated
    console.log('Index page mounted, React Helmet should update meta tags now');
    
    if (location.state && location.state.scrollToId) {
      const sectionId = location.state.scrollToId;
      const element = document.getElementById(sectionId);
      
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      
      window.history.replaceState({}, document.title);
    } else if (initialRender.current) {
      window.scrollTo(0, 0);
      initialRender.current = false;
    }
  }, [location]);

  // Enhanced debugging to check DOM structure
  useEffect(() => {
    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const headChildren = Array.from(document.head.children);
      const metaTags = headChildren.filter(child => child.tagName === 'META');
      const styleTags = headChildren.filter(child => child.tagName === 'STYLE');
      
      console.log('Current page title:', title);
      console.log('Current meta description:', description);
      console.log('Total meta tags in head:', metaTags.length);
      console.log('Total style tags in head:', styleTags.length);
      console.log('Head structure:', headChildren.map(child => child.tagName));
      
      // Check if any meta tags are incorrectly nested
      styleTags.forEach((styleTag, index) => {
        console.log(`Style tag ${index} content preview:`, styleTag.textContent?.substring(0, 100));
        if (styleTag.textContent?.includes('meta')) {
          console.error('FOUND META TAGS INSIDE STYLE TAG!', styleTag);
        }
      });
    }, 500);
  }, []);

  return (
    <>
      <Helmet>
        <title>Honest AI | Custom AI agents delivered in weeks</title>
        <meta name="description" content="Custom AI agent development with a guarantee of delivery in weeks. No hype, just results." />
        <link rel="canonical" href="https://www.honestai.us/" />
        
        {/* Open Graph meta tags */}
        <meta property="og:title" content="Honest AI | Custom AI agents delivered in weeks" />
        <meta property="og:description" content="Custom AI agent development with a guarantee of delivery in weeks. No hype, just results." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/" />
        <meta property="og:image" content="https://www.honestai.us/assets/og-home.jpg" />
        
        {/* Twitter meta tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Honest AI | Custom AI agents delivered in weeks" />
        <meta name="twitter:description" content="Custom AI agent development with a guarantee of delivery in weeks. No hype, just results." />
        <meta name="twitter:image" content="https://www.honestai.us/assets/og-home.jpg" />
      </Helmet>

      <main className="min-h-screen" id="index-hero">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <Hero />
        <ProvenTrackRecord />
        <Features />
        <Industries />
        <Services />
        <Process />
        <EnterpriseAgents />
        <CEOCorner />
        <Testimonials />
        <BlogInsights />
        <Contact />
        <Footer />
      </main>
    </>
  );
};

export default Index;
