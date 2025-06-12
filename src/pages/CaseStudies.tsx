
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
    console.log('CaseStudies page mounted, React Helmet should update meta tags now');
    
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
    document.title = "Proven AI Success Stories | Real Implementation Case Studies | Honest AI";
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'See real results from our AI implementations. Detailed case studies showing ROI, performance metrics, and transformation outcomes across insurance, manufacturing, retail, and banking sectors with measurable business impact.');
    }
    
    // Update OG tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Proven AI Success Stories | Real Implementation Case Studies | Honest AI');
    }
    
    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Real AI implementation results with measurable ROI. See how companies achieved 40% efficiency gains and millions in cost savings with our custom AI agents across multiple industries.');
    }
    
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', 'https://www.honestai.us/case-studies');
    }
    
    // Update Twitter tags
    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', 'Proven AI Success Stories | Real Implementation Case Studies | Honest AI');
    }
    
    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', 'Real AI implementation results with measurable ROI. See transformation outcomes across industries with detailed performance metrics.');
    }
    
    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://www.honestai.us/case-studies');
    }

    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      console.log('CaseStudies page - Current title:', title);
      console.log('CaseStudies page - Current meta description:', description);
      console.log('CaseStudies page - Current OG title:', ogTitle);
      console.log('CaseStudies page - Current OG image:', ogImage);
    }, 100);
  }, []);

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
        <html lang="en" />
        <title>Proven AI Success Stories | Real Implementation Case Studies | Honest AI</title>
        <meta name="description" content="See real results from our AI implementations. Detailed case studies showing ROI, performance metrics, and transformation outcomes across insurance, manufacturing, retail, and banking sectors with measurable business impact." />
        <meta name="keywords" content="AI case studies, AI implementation success stories, enterprise AI results, AI ROI case studies, business transformation AI, AI project outcomes" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Proven AI Success Stories | Real Implementation Case Studies | Honest AI" />
        <meta property="og:description" content="Real AI implementation results with measurable ROI. See how companies achieved 40% efficiency gains and millions in cost savings with our custom AI agents across multiple industries." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/case-studies" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI Case Studies - Real implementation success stories" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Proven AI Success Stories | Real Implementation Case Studies | Honest AI" />
        <meta name="twitter:description" content="Real AI implementation results with measurable ROI. See transformation outcomes across industries with detailed performance metrics." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Honest AI Case Studies" />
        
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
