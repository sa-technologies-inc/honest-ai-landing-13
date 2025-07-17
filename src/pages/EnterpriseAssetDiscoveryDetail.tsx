import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnterpriseAssetDiscoveryDetail from '@/components/case-studies/EnterpriseAssetDiscoveryDetail';

const EnterpriseAssetDiscoveryDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Revolutionizing Enterprise Asset Discovery with Custom AI Agents",
    "description": "Transforming content discovery and asset management for global marketing services provider managing over 100 million digital assets.",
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
    "industry": "Marketing Services",
    "keywords": ["enterprise asset discovery", "AI agents", "marketing services", "multimodal AI", "content discovery", "asset management"]
  };

  return (
    <>
      <Helmet>
        <title>Enterprise Asset Discovery Case Study | AI Implementation Success | Honest AI</title>
        <meta name="description" content="See how global marketing services provider revolutionized asset discovery with custom AI agents, managing over 100 million assets with 85% improved search accuracy and 60% faster content discovery." />
        <meta name="keywords" content="enterprise asset discovery, AI agents, marketing services, multimodal AI, content discovery, asset management, digital asset optimization" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/enterprise-asset-discovery" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Enterprise Asset Discovery Case Study | AI Implementation Success | Honest AI" />
        <meta property="og:description" content="Marketing services provider achieved 85% improved search accuracy managing 100M+ assets with custom AI agents." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/enterprise-asset-discovery" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Enterprise Asset Discovery Case Study - AI Implementation for Content Management" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Enterprise Asset Discovery Case Study | Honest AI" />
        <meta name="twitter:description" content="85% improved search accuracy managing 100M+ assets with custom AI agents for content discovery." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&q=80" />
        
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="author" content="Honest AI" />
        <meta name="googlebot" content="index, follow" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <EnterpriseAssetDiscoveryDetail />
        <Footer />
      </main>
    </>
  );
};

export default EnterpriseAssetDiscoveryDetailPage;