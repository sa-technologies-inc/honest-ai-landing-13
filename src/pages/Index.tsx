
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

  // Aggressive meta tag cleanup and proper placement
  useEffect(() => {
    const fixMetaTags = () => {
      console.log('Starting meta tag cleanup and proper placement...');
      
      // First, let's clean up any meta tags that might be in style elements
      const allElements = document.querySelectorAll('*');
      allElements.forEach((element) => {
        if (element.innerHTML && element.innerHTML.includes('<meta')) {
          console.warn('Found meta tags in element:', element.tagName, element);
          if (element.tagName === 'STYLE') {
            console.error('CRITICAL: Meta tags found in STYLE element, removing...');
            element.innerHTML = element.innerHTML.replace(/<meta[^>]*>/g, '');
          }
        }
      });

      // Ensure our meta tags are properly set in the head
      const head = document.head;
      
      // Remove any existing meta tags we're going to replace
      const existingMetas = head.querySelectorAll('meta[name="description"], meta[property^="og:"], meta[name^="twitter:"]');
      existingMetas.forEach(meta => {
        console.log('Removing existing meta tag:', meta.outerHTML);
        meta.remove();
      });

      // Manually create and append meta tags to ensure they're in the right place
      const metaTags = [
        { name: 'description', content: 'Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.' },
        { property: 'og:title', content: 'Honest AI | Custom AI agents delivered in weeks' },
        { property: 'og:description', content: 'Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://www.honestai.us/' },
        { property: 'og:image', content: 'https://www.honestai.us/assets/og-home.jpg' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Honest AI | Custom AI agents delivered in weeks' },
        { name: 'twitter:description', content: 'Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.' },
        { name: 'twitter:image', content: 'https://www.honestai.us/assets/og-home.jpg' }
      ];

      metaTags.forEach(({ name, property, content }) => {
        const metaElement = document.createElement('meta');
        if (name) metaElement.setAttribute('name', name);
        if (property) metaElement.setAttribute('property', property);
        metaElement.setAttribute('content', content);
        head.appendChild(metaElement);
        console.log('Added meta tag to head:', metaElement.outerHTML);
      });

      // Update title
      document.title = 'Honest AI | Custom AI agents delivered in weeks';
      console.log('Updated page title:', document.title);

      // Final verification
      setTimeout(() => {
        const headChildren = Array.from(document.head.children);
        const metaTags = headChildren.filter(child => child.tagName === 'META');
        const styleTags = headChildren.filter(child => child.tagName === 'STYLE');
        
        console.log('Final verification:');
        console.log('Total meta tags in head:', metaTags.length);
        console.log('Total style tags in head:', styleTags.length);
        console.log('Head structure:', headChildren.map(child => child.tagName));
        
        // Check if any style tags still contain meta content
        styleTags.forEach((styleTag, index) => {
          if (styleTag.textContent?.includes('meta')) {
            console.error('STILL FOUND META CONTENT IN STYLE TAG!', styleTag);
          }
        });
        
        console.log('Meta tags now in head:', metaTags.map(tag => tag.outerHTML));
      }, 100);
    };

    // Run immediately and also with a slight delay to catch any late renders
    fixMetaTags();
    const timeoutId = setTimeout(fixMetaTags, 500);
    
    return () => clearTimeout(timeoutId);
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
