import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FintechMarketIntelligenceDetail from '@/components/case-studies/FintechMarketIntelligenceDetail';

const FintechMarketIntelligenceDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Enabling Real-Time Market Intelligence with Custom AI Agents",
    "description": "Transforming cryptocurrency market analysis with AI-powered sentiment analysis and real-time intelligence for global fintech platform serving 90+ million users.",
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
    "industry": "Financial Technology",
    "keywords": ["fintech", "market intelligence", "AI agents", "cryptocurrency", "sentiment analysis", "multilingual NLP", "real-time analytics"]
  };

  return (
    <>
      <Helmet>
        <title>Fintech Market Intelligence Case Study | AI Implementation Success | Honest AI</title>
        <meta name="description" content="Discover how global fintech platform achieved 92% accuracy in sentiment analysis and 70% faster market insights using custom AI agents for real-time cryptocurrency intelligence serving 90+ million users." />
        <meta name="keywords" content="fintech, market intelligence, AI agents, cryptocurrency, sentiment analysis, multilingual NLP, real-time analytics, financial technology" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/fintech-market-intelligence" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Fintech Market Intelligence Case Study | AI Implementation Success | Honest AI" />
        <meta property="og:description" content="Global fintech platform achieved 92% accuracy in sentiment analysis with custom AI agents for cryptocurrency intelligence." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/fintech-market-intelligence" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Fintech Market Intelligence Case Study - AI-Powered Cryptocurrency Analysis" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Fintech Market Intelligence Case Study | Honest AI" />
        <meta name="twitter:description" content="92% accuracy in sentiment analysis with custom AI agents for cryptocurrency market intelligence." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80" />
        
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
        <FintechMarketIntelligenceDetail />
        <Footer />
      </main>
    </>
  );
};

export default FintechMarketIntelligenceDetailPage;