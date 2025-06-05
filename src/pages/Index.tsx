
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
import { Helmet } from 'react-helmet-async';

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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Honest AI",
    "url": "https://honestai.lovable.app",
    "description": "Enterprise AI solutions and custom AI agents for businesses across industries",
    "serviceType": "AI Development",
    "areaServed": "Global",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AI Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Custom AI Agents",
            "description": "Tailored AI solutions for specific business needs"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Enterprise AI Implementation",
            "description": "Full-scale AI transformation for enterprises"
          }
        }
      ]
    }
  };

  return (
    <>
      <Helmet>
        <title>Honest AI | Enterprise AI Solutions & Custom AI Agents</title>
        <meta name="description" content="Transform your business with enterprise AI solutions and custom AI agents. Proven track record across retail, banking, insurance, manufacturing, and government sectors." />
        <meta name="keywords" content="enterprise AI, custom AI agents, AI solutions, business automation, AI development, artificial intelligence, AI transformation, AI consulting" />
        
        <meta property="og:title" content="Honest AI | Enterprise AI Solutions & Custom AI Agents" />
        <meta property="og:description" content="Transform your business with enterprise AI solutions and custom AI agents across industries." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.lovable.app" />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Honest AI | Enterprise AI Solutions" />
        <meta name="twitter:description" content="Transform your business with enterprise AI solutions and custom AI agents." />
        <meta name="twitter:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://honestai.lovable.app" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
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
