
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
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

const Solutions = () => {
  const location = useLocation();
  const initialRender = useRef(true);

  useEffect(() => {
    console.log('Solutions page mounted, React Helmet should update meta tags now');
    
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

  useEffect(() => {
    // Force update document head
    document.title = "AI Agent Portfolio | Custom Solutions for Every Industry | Honest AI";
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore our proven AI agent portfolio built for legal, finance, manufacturing, and customer operations. See real screenshots and case studies of enterprise AI solutions delivered in weeks.');
    }
    
    // Update OG tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'AI Agent Portfolio | Custom Solutions for Every Industry | Honest AI');
    }
    
    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Explore proven AI agents built for legal, finance, manufacturing, and customer operations. Real screenshots and measurable results from enterprise implementations.');
    }
    
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', 'https://www.honestai.us/solutions');
    }
    
    let ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) {
      ogImage.setAttribute('content', 'https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png');
    }
    
    // Update Twitter tags
    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', 'AI Agent Portfolio | Custom Solutions for Every Industry');
    }
    
    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', 'Proven AI agents for legal, finance, manufacturing, and customer ops. See real implementations and results.');
    }
    
    let twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (twitterImage) {
      twitterImage.setAttribute('content', 'https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png');
    }
    
    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://www.honestai.us/solutions');
    }

    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      console.log('Solutions page - Current title:', title);
      console.log('Solutions page - Current meta description:', description);
      console.log('Solutions page - Current OG title:', ogTitle);
      console.log('Solutions page - Current OG image:', ogImage);
    }, 100);
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Custom AI Agent Solutions",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    },
    "description": "Custom-built AI agents for legal, finance, manufacturing, customer ops, and more",
    "serviceType": "AI Development"
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>AI Agent Portfolio | Custom Solutions for Every Industry | Honest AI</title>
        <meta name="description" content="Explore our proven AI agent portfolio built for legal, finance, manufacturing, and customer operations. See real screenshots and case studies of enterprise AI solutions delivered in weeks." />
        <meta name="keywords" content="AI agent portfolio, custom AI solutions, enterprise AI agents, industry AI solutions, business automation agents, AI case studies" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        <link rel="canonical" href="https://www.honestai.us/solutions" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="AI Agent Portfolio | Custom Solutions for Every Industry | Honest AI" />
        <meta property="og:description" content="Explore proven AI agents built for legal, finance, manufacturing, and customer operations. Real screenshots and measurable results from enterprise implementations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/solutions" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI Solutions - Custom AI agents for every industry" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="AI Agent Portfolio | Custom Solutions for Every Industry" />
        <meta name="twitter:description" content="Proven AI agents for legal, finance, manufacturing, and customer ops. See real implementations and results." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png" />
        <meta name="twitter:image:alt" content="Honest AI Solutions - Custom AI agents portfolio" />
        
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
