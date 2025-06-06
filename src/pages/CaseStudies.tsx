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
        <title>Real AI Success Stories | Case Studies & Results | Honest AI</title>
        <meta name="description" content="Explore proven AI implementations across industries. See real results, ROI metrics, and transformation stories from our successful client projects." />
        <link rel="canonical" href="https://www.honestai.us/case-studies" />
        <meta property="og:title" content="Real AI Success Stories | Case Studies & Results | Honest AI" />
        <meta property="og:description" content="Discover how businesses achieved measurable success with custom AI agents. Real case studies with proven results and ROI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/case-studies" />
        <meta property="og:image" content="https://www.honestai.us/assets/og-case-studies.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Real AI Success Stories | Case Studies & Results | Honest AI" />
        <meta name="twitter:description" content="Discover how businesses achieved measurable success with custom AI agents. Real case studies with proven results and ROI." />
        <meta name="twitter:image" content="https://www.honestai.us/assets/og-case-studies.jpg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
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
