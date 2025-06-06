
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
    "url": "https://www.honestai.us",
    "description": "Enterprise AI development company specializing in custom AI agents with guaranteed delivery timelines",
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
        <title>Enterprise AI Development | Custom AI Agents in Weeks | Honest AI</title>
        <meta name="description" content="Transform your business with custom AI agents delivered in weeks, not months. Honest AI specializes in enterprise AI solutions with guaranteed delivery for Fortune 500 companies." />
        <meta name="keywords" content="enterprise AI, custom AI agents, AI development, business automation, AI transformation, Fortune 500 AI solutions" />
        
        <meta property="og:title" content="Enterprise AI Development | Custom AI Agents in Weeks | Honest AI" />
        <meta property="og:description" content="Transform your business with custom AI agents delivered in weeks. Proven enterprise AI solutions for Fortune 500 companies with guaranteed delivery timelines." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/" />
        <meta property="og:image" content="https://www.honestai.us/assets/og-home.jpg" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Enterprise AI Development | Custom AI Agents in Weeks | Honest AI" />
        <meta name="twitter:description" content="Transform your business with custom AI agents delivered in weeks. Proven enterprise AI solutions with guaranteed delivery." />
        <meta name="twitter:image" content="https://www.honestai.us/assets/og-home.jpg" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.honestai.us/" />
        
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
