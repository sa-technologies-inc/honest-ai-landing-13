import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DigitalHealthcareDetail from '@/components/case-studies/DigitalHealthcareDetail';

const DigitalHealthcareDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Scaling Smarter Healthcare with Generative AI Agents",
    "description": "Transforming healthcare delivery across India's digital health system with AI-powered clinical support and intelligent patient care automation.",
    "author": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    },
    "industry": "Healthcare Technology",
    "keywords": ["digital healthcare", "AI agents", "clinical support", "patient care automation", "healthcare AI", "digital health transformation"]
  };

  return (
    <>
      <Helmet>
        <title>Digital Healthcare AI Case Study | Scaling Healthcare with AI Agents | Honest AI</title>
        <meta name="description" content="See how leading Indian digital health company scaled healthcare delivery with AI agents, achieving 85% improvement in patient care efficiency and 70% reduction in clinical documentation time." />
        <meta name="keywords" content="digital healthcare AI, healthcare agents, clinical support AI, patient care automation, healthcare transformation, digital health technology" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/digital-healthcare-ai" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Digital Healthcare AI Case Study | Scaling Healthcare with AI Agents | Honest AI" />
        <meta property="og:description" content="Leading digital health company achieved 85% improvement in patient care efficiency with AI agents." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/digital-healthcare-ai" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Digital Healthcare AI Implementation - Clinical Support and Patient Care" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Digital Healthcare AI Case Study | Honest AI" />
        <meta name="twitter:description" content="85% improvement in patient care efficiency with AI agents for healthcare." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <DigitalHealthcareDetail />
        <Footer />
      </main>
    </>
  );
};

export default DigitalHealthcareDetailPage;