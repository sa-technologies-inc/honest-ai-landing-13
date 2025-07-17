import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import EnterpriseAssetDiscoveryDetail from '@/components/case-studies/EnterpriseAssetDiscoveryDetail';

const EnterpriseAssetDiscoveryDetailPage = () => {
  return (
    <>
      <Helmet>
        <title>Enterprise Asset Discovery Case Study | AI Implementation Success | Honest AI</title>
        <meta name="description" content="Explore how we revolutionized enterprise asset discovery with custom AI agents for a global marketing services provider managing over 100 million assets." />
        <meta name="keywords" content="enterprise asset discovery, AI agents, marketing services, multimodal AI, content discovery, asset management" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/enterprise-asset-discovery" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Enterprise Asset Discovery Case Study | AI Implementation Success | Honest AI" />
        <meta property="og:description" content="Revolutionizing enterprise asset discovery with custom AI agents for improved content discoverability." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/enterprise-asset-discovery" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Enterprise Asset Discovery Case Study" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Enterprise Asset Discovery Case Study | Honest AI" />
        <meta name="twitter:description" content="Revolutionizing enterprise asset discovery with custom AI agents." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&q=80" />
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