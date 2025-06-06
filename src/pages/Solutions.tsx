import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SolutionsHero from '@/components/solutions/SolutionsHero';
import WhatWeBuild from '@/components/solutions/WhatWeBuild';
import WhereWeDeliver from '@/components/solutions/WhereWeDeliver';
import AIPlatformsShowcase from '@/components/solutions/AIPlatformsShowcase';
import WhyItWorks from '@/components/solutions/WhyItWorks';
import { Helmet } from 'react-helmet-async';

const Solutions = () => {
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
    "@type": "Service",
    "name": "AI Solutions & Platforms",
    "description": "Enterprise AI solutions including custom AI agents, automation platforms, and intelligent workflows",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    },
    "serviceType": "AI Development"
  };

  return (
    <>
      <Helmet>
        <title>Custom AI Agents for Real-World Business Needs | Honest AI</title>
        <meta name="description" content="Explore Honest AI's custom-built AI agents designed for legal, finance, manufacturing, customer ops, and more—powered by real-world examples and screenshots." />
        <meta name="keywords" content="AI solutions, custom AI agents, automation platforms, enterprise AI, AI development, intelligent workflows, business automation, AI platforms" />
        
        <meta property="og:title" content="Explore Our AI Agent Portfolio | Honest AI Solutions" />
        <meta property="og:description" content="See how Honest AI delivers powerful, domain-specific agents—from research and retrieval bots to automation and anomaly detection. With real screenshots." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/solutions" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Explore Our AI Agent Portfolio | Honest AI Solutions" />
        <meta name="twitter:description" content="Discover real AI agents we've built for legal, retail, finance, and government workflows. Visual examples included." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.honestai.us/solutions" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen" id="solutions-hero">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        
        <section className="bg-gray-50 py-4 border-b">
          <div className="container mx-auto px-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-gray-600 font-medium">
                    Solutions
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <SolutionsHero />
        <WhatWeBuild />
        <WhereWeDeliver />
        <AIPlatformsShowcase />
        <WhyItWorks />
        <Footer />
      </main>
    </>
  );
};

export default Solutions;
