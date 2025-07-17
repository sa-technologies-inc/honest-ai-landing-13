import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SustainabilityUtilityDetail from '@/components/case-studies/SustainabilityUtilityDetail';

const SustainabilityUtilityDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Empowering Global Sustainability with AI Agents for Utility Data Intelligence",
    "description": "Accelerating sustainability outcomes through intelligent utility data processing and energy analytics for global climate solutions.",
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
    "industry": "Sustainability & Energy",
    "keywords": ["sustainability AI", "utility data processing", "energy analytics", "climate solutions", "multilingual AI"]
  };

  return (
    <>
      <Helmet>
        <title>Sustainability AI Case Study | Utility Data Intelligence with AI Agents | Honest AI</title>
        <meta name="description" content="See how climate solutions provider achieved 58% increase in data extraction accuracy and 67% reduction in processing time using AI agents for utility data intelligence and sustainability analytics." />
        <meta name="keywords" content="sustainability AI, utility data processing, energy analytics, climate solutions, multilingual AI, carbon footprint reduction" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/sustainability-utility-intelligence" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Sustainability AI Case Study | Utility Data Intelligence with AI Agents | Honest AI" />
        <meta property="og:description" content="Climate solutions provider achieved 58% increase in data extraction accuracy with AI agents for sustainability analytics." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/sustainability-utility-intelligence" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Sustainability AI Implementation - Utility Data Intelligence" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Sustainability AI Case Study | Honest AI" />
        <meta name="twitter:description" content="58% increase in data extraction accuracy with AI agents for sustainability analytics." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <SustainabilityUtilityDetail />
        <Footer />
      </main>
    </>
  );
};

export default SustainabilityUtilityDetailPage;