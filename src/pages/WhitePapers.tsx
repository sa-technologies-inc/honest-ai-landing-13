
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhitePapersHero from '@/components/white-papers/WhitePapersHero';
import WhitePapersGrid from '@/components/white-papers/WhitePapersGrid';
import { Helmet } from 'react-helmet-async';

const WhitePapers = () => {
  const location = useLocation();
  const initialRender = useRef(true);

  useEffect(() => {
    console.log('WhitePapers page mounted, React Helmet should update meta tags now');
    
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
    "name": "AI White Papers",
    "description": "Comprehensive white papers on AI implementation, best practices, and industry insights for enterprise transformation",
    "mainEntity": {
      "@type": "ItemList",
      "name": "White Papers",
      "description": "Research and insights on AI solutions"
    }
  };

  return (
    <>
      <Helmet prioritizeSeoTags>
        <html lang="en" />
        <title>AI White Papers | Expert Insights & Best Practices | Honest AI</title>
        <meta name="description" content="Access comprehensive white papers on AI implementation, enterprise transformation strategies, and industry best practices. Download expert insights on custom AI agents, automation, and digital transformation." />
        <meta name="keywords" content="AI white papers, artificial intelligence research, enterprise AI guide, AI implementation best practices, AI transformation insights, business automation guides" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        
        <link rel="canonical" href="https://www.honestai.us/white-papers" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="AI White Papers | Expert Insights & Best Practices | Honest AI" />
        <meta property="og:description" content="Download comprehensive white papers on AI implementation and enterprise transformation. Expert insights on custom AI agents and automation strategies." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/white-papers" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI White Papers - Expert insights and best practices" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="AI White Papers | Expert Insights & Best Practices | Honest AI" />
        <meta name="twitter:description" content="Download comprehensive white papers on AI implementation and enterprise transformation strategies." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Honest AI White Papers" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen" id="white-papers-hero">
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
                    White Papers
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <WhitePapersHero />
        <WhitePapersGrid />
        <Footer />
      </main>
    </>
  );
};

export default WhitePapers;
