import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FintechMarketIntelligenceDetail from '@/components/case-studies/FintechMarketIntelligenceDetail';

const FintechMarketIntelligenceDetailPage = () => {
  return (
    <>
      <Helmet>
        <title>Fintech Market Intelligence Case Study | AI Implementation Success | Honest AI</title>
        <meta name="description" content="Explore how we enabled real-time market intelligence with custom AI agents for a global fintech platform serving over 90 million users." />
        <meta name="keywords" content="fintech, market intelligence, AI agents, cryptocurrency, sentiment analysis, multilingual NLP, real-time analytics" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/fintech-market-intelligence" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Fintech Market Intelligence Case Study | AI Implementation Success | Honest AI" />
        <meta property="og:description" content="Enabling real-time market intelligence with custom AI agents for cryptocurrency sentiment analysis." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/fintech-market-intelligence" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Fintech Market Intelligence Case Study" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Fintech Market Intelligence Case Study | Honest AI" />
        <meta name="twitter:description" content="Real-time market intelligence with custom AI agents." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80" />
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