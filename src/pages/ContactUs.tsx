
import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Contact from '@/components/Contact';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const ContactUs = () => {
  const location = useLocation();

  useEffect(() => {
    console.log('ContactUs page mounted, React Helmet should update meta tags now');
    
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

  useEffect(() => {
    // Force update document head
    document.title = "Contact Our AI Experts | Free Consultation | Honest AI";
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Ready to transform your business with AI? Contact Honest AI for a free consultation on custom AI agent development, enterprise solutions, and implementation planning.');
    }
    
    // Update OG tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Contact Our AI Experts | Free Consultation | Honest AI');
    }
    
    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Get expert guidance on AI implementation. Free consultation with our enterprise AI specialists to discuss your custom agent requirements and transform your business.');
    }
    
    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', 'https://www.honestai.us/contact');
    }
    
    // Update Twitter tags
    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) {
      twitterTitle.setAttribute('content', 'Contact Our AI Experts | Free Consultation | Honest AI');
    }
    
    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) {
      twitterDescription.setAttribute('content', 'Get expert guidance on AI implementation. Free consultation with our enterprise AI specialists to discuss your requirements.');
    }
    
    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', 'https://www.honestai.us/contact');
    }

    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      console.log('ContactUs page - Current title:', title);
      console.log('ContactUs page - Current meta description:', description);
      console.log('ContactUs page - Current OG title:', ogTitle);
      console.log('ContactUs page - Current OG image:', ogImage);
    }, 100);
  }, []);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Honest AI",
    "description": "Get started with custom AI agent development. Contact our enterprise AI experts for consultation and project planning",
    "mainEntity": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    }
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Contact Our AI Experts | Free Consultation | Honest AI</title>
        <meta name="description" content="Ready to transform your business with AI? Contact Honest AI for a free consultation on custom AI agent development, enterprise solutions, and implementation planning." />
        <meta name="keywords" content="contact AI experts, AI consultation, AI development contact, enterprise AI consultation, AI implementation planning, custom AI agents contact" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="googlebot" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        <link rel="canonical" href="https://www.honestai.us/contact" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Contact Our AI Experts | Free Consultation | Honest AI" />
        <meta property="og:description" content="Get expert guidance on AI implementation. Free consultation with our enterprise AI specialists to discuss your custom agent requirements and transform your business." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/contact" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Contact Honest AI - Free AI consultation" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Contact Our AI Experts | Free Consultation | Honest AI" />
        <meta name="twitter:description" content="Get expert guidance on AI implementation. Free consultation with our enterprise AI specialists to discuss your requirements." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Contact Honest AI" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen bg-background">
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
                    Contact
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <section id="contact-hero" className="py-20 md:py-32 bg-[#051836] text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                Get in <span className="text-primary">Touch</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Have questions about our AI solutions? We're here to help you navigate the possibilities
                and find the right approach for your organization.
              </p>
            </div>
          </div>
        </section>
        
        <Contact />
        
        <Footer />
      </main>
    </>
  );
};

export default ContactUs;
