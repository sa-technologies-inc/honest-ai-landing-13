
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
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

  // Direct DOM manipulation to set meta tags properly
  useEffect(() => {
    console.log('Index page: Setting meta tags via direct DOM manipulation');
    
    // Set title
    document.title = 'Honest AI | Custom AI agents delivered in weeks';
    
    // Function to create or update meta tag
    const setMetaTag = (name: string, content: string, property?: string) => {
      const selector = property ? `meta[property="${property}"]` : `meta[name="${name}"]`;
      let meta = document.querySelector(selector) as HTMLMetaElement;
      
      if (!meta) {
        meta = document.createElement('meta');
        if (property) {
          meta.setAttribute('property', property);
        } else {
          meta.setAttribute('name', name);
        }
        document.head.appendChild(meta);
        console.log(`Created new meta tag: ${property || name}`);
      }
      
      meta.setAttribute('content', content);
      console.log(`Set meta ${property || name}: ${content}`);
    };

    // Remove any existing problematic meta tags first
    const cleanupMetaTags = () => {
      // Remove meta tags from anywhere that's not head
      const bodyMetas = document.body.querySelectorAll('meta');
      bodyMetas.forEach(meta => {
        console.log('Removing meta from body:', meta.outerHTML);
        meta.remove();
      });

      // Check for meta tags in style elements and remove them
      const styleElements = document.querySelectorAll('style');
      styleElements.forEach(style => {
        if (style.innerHTML.includes('<meta')) {
          console.log('Found meta tags in style element, cleaning...');
          style.innerHTML = style.innerHTML.replace(/<meta[^>]*>/g, '');
        }
      });
    };

    cleanupMetaTags();

    // Set all meta tags including proper Twitter Cards
    setMetaTag('description', 'Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.');
    setMetaTag('', 'Honest AI | Custom AI agents delivered in weeks', 'og:title');
    setMetaTag('', 'Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.', 'og:description');
    setMetaTag('', 'website', 'og:type');
    setMetaTag('', 'https://www.honestai.us/', 'og:url');
    setMetaTag('', 'https://www.honestai.us/assets/og-home.jpg', 'og:image');
    
    // Twitter Card meta tags - ensure they're properly set
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:site', '@honestai_us');
    setMetaTag('twitter:creator', '@honestai_us');
    setMetaTag('twitter:title', 'Honest AI | Custom AI agents delivered in weeks');
    setMetaTag('twitter:description', 'Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.');
    setMetaTag('twitter:image', 'https://www.honestai.us/assets/og-home.jpg');
    setMetaTag('twitter:image:alt', 'Honest AI - Custom AI agents delivered in weeks');

    // Set canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://www.honestai.us/');

    // Continuous cleanup to prevent meta tags from being misplaced
    const interval = setInterval(() => {
      cleanupMetaTags();
      
      // Verify all meta tags are in head
      const allMetas = document.querySelectorAll('meta');
      allMetas.forEach(meta => {
        if (meta.parentElement !== document.head) {
          console.log('Moving misplaced meta to head:', meta.outerHTML);
          document.head.appendChild(meta);
        }
      });
    }, 1000);

    // Final verification
    setTimeout(() => {
      console.log('=== META TAG VERIFICATION ===');
      const headMetas = document.head.querySelectorAll('meta');
      console.log('Meta tags in head:', headMetas.length);
      headMetas.forEach(meta => {
        console.log('Meta in head:', meta.outerHTML);
      });
      
      // Specifically check Twitter Card tags
      const twitterMetas = document.head.querySelectorAll('meta[name^="twitter:"]');
      console.log('Twitter Card meta tags:', twitterMetas.length);
      twitterMetas.forEach(meta => {
        console.log('Twitter meta:', meta.outerHTML);
      });
      
      const bodyMetas = document.body.querySelectorAll('meta');
      if (bodyMetas.length > 0) {
        console.error('ERROR: Meta tags still in body:', bodyMetas.length);
      }
      
      const styleMetas = Array.from(document.querySelectorAll('style')).filter(style => 
        style.innerHTML.includes('<meta')
      );
      if (styleMetas.length > 0) {
        console.error('ERROR: Meta tags still in style elements:', styleMetas.length);
      }
      console.log('=== END VERIFICATION ===');
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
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
  );
};

export default Index;
