import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AutomotivePersonalizationDetail from '@/components/case-studies/AutomotivePersonalizationDetail';

const AutomotivePersonalizationDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Driving Personalization and Production Efficiency with Generative AI Agents",
    "description": "Modernizing luxury automotive customer experience and manufacturing with AI-powered personalization and quality inspection.",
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
    "industry": "Automotive",
    "keywords": ["automotive AI", "personalization", "manufacturing efficiency", "quality inspection", "generative AI"]
  };

  return (
    <>
      <Helmet>
        <title>Automotive AI Personalization Case Study | Production Efficiency with AI Agents | Honest AI</title>
        <meta name="description" content="See how luxury automotive manufacturer achieved 20% reduction in configuration time and 60% acceleration in vehicle simulation using generative AI agents for personalization and manufacturing efficiency." />
        <meta name="keywords" content="automotive AI, vehicle personalization, manufacturing efficiency, AI agents, quality inspection, generative AI automotive" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/automotive-personalization-ai" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Automotive AI Personalization Case Study | Production Efficiency with AI Agents | Honest AI" />
        <meta property="og:description" content="Luxury automotive manufacturer achieved 20% reduction in configuration time and 60% acceleration in vehicle simulation with AI agents." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/automotive-personalization-ai" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Automotive AI Implementation - Personalization and Manufacturing" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Automotive AI Personalization Case Study | Honest AI" />
        <meta name="twitter:description" content="20% reduction in configuration time and 60% acceleration in vehicle simulation with AI agents." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <AutomotivePersonalizationDetail />
        <Footer />
      </main>
    </>
  );
};

export default AutomotivePersonalizationDetailPage;