import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudiesHero from '@/components/case-studies/CaseStudiesHero';
import CaseStudiesGrid from '@/components/case-studies/CaseStudiesGrid';
import { Helmet } from 'react-helmet-async';

const CaseStudies = () => {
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
    "@type": "CollectionPage",
    "name": "AI Implementation Case Studies",
    "description": "Real-world examples of successful AI implementations across industries including insurance, banking, manufacturing, and retail",
    "mainEntity": {
      "@type": "ItemList",
      "name": "Case Studies",
      "description": "Success stories from AI implementations"
    }
  };

  return (
    <>
      <Helmet>
        <title>AI Agent Case Studies & Real Results | Honest AI</title>
        <meta name="description" content="See how Honest AI delivers measurable business outcomes through custom AI agents. Explore case studies across legal, finance, retail, and more." />
        <meta name="keywords" content="AI case studies, AI implementation, AI success stories, enterprise AI examples, AI ROI, AI transformation, industry AI solutions" />
        
        <meta property="og:title" content="Real AI Agent Case Studies | Honest AI Solutions in Action" />
        <meta property="og:description" content="Explore how domain-specific AI agents built by Honest AI are solving real business challenges. Detailed case studies across industries." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/case-studies" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Real AI Agent Case Studies | Honest AI Solutions in Action" />
        <meta name="twitter:description" content="Discover how businesses across sectors achieved automation, accuracy, and scale with Honest AI's custom-built agents." />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.honestai.us/case-studies" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen" id="case-studies-hero">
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
                    Case Studies
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <CaseStudiesHero />
        <CaseStudiesGrid />
        <Footer />
      </main>
    </>
  );
};

export default CaseStudies;
