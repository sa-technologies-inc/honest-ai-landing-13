import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import Industries from '@/components/Industries';

const Index = () => {
  const location = useLocation();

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
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Honest AI",
    "description": "Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.",
    "url": "https://www.honestai.us",
    "logo": "https://www.honestai.us/lovable-uploads/b741d74f-00ba-4800-b075-04e5f1b00324.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "contactType": "Customer Service",
      "url": "https://www.honestai.us/contact"
    }
  };

  return (
    <>
      <Helmet>
        <title>Honest AI | Custom AI agents delivered in weeks</title>
        <meta name="description" content="Custom AI agent development with a guarantee of delivery in weeks. No hype, just results." />
        <link rel="canonical" href="https://www.honestai.us/" />
        
        <meta property="og:title" content="Honest AI | Custom AI agents delivered in weeks" />
        <meta property="og:description" content="Custom AI agent development with a guarantee of delivery in weeks. No hype, just results." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/" />
        <meta property="og:image" content="https://www.honestai.us/assets/og-home.jpg" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Honest AI | Custom AI agents delivered in weeks" />
        <meta name="twitter:description" content="Custom AI agent development with a guarantee of delivery in weeks. No hype, just results." />
        <meta name="twitter:image" content="https://www.honestai.us/assets/og-home.jpg" />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="keywords" content="AI agents, custom AI development, artificial intelligence, business automation, AI solutions, machine learning, enterprise AI" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
          <Hero />
        </div>
        <Features />
        <Process />
        <Industries />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </>
  );
};

export default Index;
