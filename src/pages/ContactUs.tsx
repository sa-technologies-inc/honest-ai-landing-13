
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
    "@type": "ContactPage",
    "name": "Contact Honest AI",
    "description": "Have a question or want to explore AI agents for your business? Contact Honest AI to discuss custom solutions tailored to your industry",
    "mainEntity": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    }
  };

  return (
    <>
      <Helmet>
        <title>Let's Talk AI | Contact Honest AI for Custom Solutions</title>
        <meta name="description" content="Have a question or want to explore AI agents for your business? Contact Honest AI to discuss custom solutions tailored to your industry." />
        <meta name="keywords" content="contact AI experts, AI consultation, AI project inquiry, enterprise AI contact, AI solutions consultation, get in touch" />
        
        <meta property="og:title" content="Let's Talk AI | Contact Honest AI for Custom Solutions" />
        <meta property="og:description" content="Reach out to Honest AI to start a conversation about domain-specific AI agents, automation, and operational efficiency." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/contact" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Let's Talk AI | Contact Honest AI for Custom Solutions" />
        <meta name="twitter:description" content="Have a project or idea? Get in touch with Honest AI to explore tailored AI solutions for your business." />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://www.honestai.us/contact" />
        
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
