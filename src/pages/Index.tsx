
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import useSEO from '@/hooks/useSEO';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProvenTrackRecord from '@/components/ProvenTrackRecord';
import Industries from '@/components/Industries';
import Services from '@/components/Services';
import Process from '@/components/Process';
import ImplementationRoadmap from '@/components/ImplementationRoadmap';
import EnterpriseAgents from '@/components/EnterpriseAgents';
import Testimonials from '@/components/Testimonials';
import CEOCorner from '@/components/CEOCorner';
import BlogInsights from '@/components/BlogInsights';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  const location = useLocation();
  const initialRender = useRef(true);

  // SEO configuration for homepage
  useSEO({
    title: 'Honest AI | Custom AI Agents Delivered in Weeks - No Hype, Just Results',
    description: 'Transform your business with custom AI agents delivered in weeks, not months. Proven track record across industries. Get measurable ROI from day one with our enterprise AI solutions.',
    keywords: 'custom AI agents, AI automation, enterprise AI solutions, AI consulting, business automation, AI implementation, intelligent agents',
    canonical: 'https://www.honestai.us/',
    ogImage: 'https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png',
    ogType: 'website',
    structuredData: {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us/",
      "logo": "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png",
      "description": "Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.",
      "sameAs": [
        "https://linkedin.com/company/honest-ai",
        "https://twitter.com/honestai"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer service",
        "availableLanguage": "English"
      },
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "US"
      },
      "founder": {
        "@type": "Person",
        "name": "Honest AI Team"
      },
      "foundingDate": "2023",
      "industry": "Artificial Intelligence",
      "numberOfEmployees": "10-50"
    }
  });

  useEffect(() => {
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "Honest AI",
    "url": "https://www.honestai.us/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.honestai.us/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Honest AI | Custom AI Agents Delivered in Weeks - No Hype, Just Results</title>
        <meta name="description" content="Transform your business with custom AI agents delivered in weeks, not months. Proven track record across industries. Get measurable ROI from day one with our enterprise AI solutions." />
        <meta name="keywords" content="custom AI agents, AI automation, enterprise AI solutions, AI consulting, business automation, AI implementation, intelligent agents" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        
        <link rel="canonical" href="https://www.honestai.us/" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Honest AI | Custom AI Agents Delivered in Weeks - No Hype, Just Results" />
        <meta property="og:description" content="Transform your business with custom AI agents delivered in weeks, not months. Proven track record across industries. Get measurable ROI from day one." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI - Custom AI agents delivered in weeks" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Honest AI | Custom AI Agents Delivered in Weeks" />
        <meta name="twitter:description" content="Transform your business with custom AI agents delivered in weeks, not months. Proven enterprise AI solutions with measurable ROI." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Honest AI - Custom AI agents delivered in weeks" />
        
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
        <Process />
        <Services />
        <Industries />
        <ImplementationRoadmap />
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
