import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SpeechSupportDetail from '@/components/case-studies/SpeechSupportDetail';

const SpeechSupportDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Enhancing Communication Independence with Generative AI Agents for Speech Support",
    "description": "Restoring speech confidence for individuals with neurological communication disorders through AI-powered speech assistance and communication support systems.",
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
    "industry": "Healthcare Research",
    "keywords": ["speech therapy AI", "communication disorders", "neurological support", "speech assistance", "communication independence", "assistive technology"]
  };

  return (
    <>
      <Helmet>
        <title>Speech Support AI Case Study | Communication Independence with AI Agents | Honest AI</title>
        <meta name="description" content="Discover how neurological research institute achieved 92% improvement in communication outcomes for speech disorder patients using AI agents for personalized speech support and therapy." />
        <meta name="keywords" content="speech therapy AI, communication disorders AI, neurological support, speech assistance technology, communication independence, assistive AI technology" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/speech-support-ai" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Speech Support AI Case Study | Communication Independence with AI Agents | Honest AI" />
        <meta property="og:description" content="Neurological research institute achieved 92% improvement in communication outcomes with AI agents." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/speech-support-ai" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Speech Support AI Implementation - Communication Independence and Therapy" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Speech Support AI Case Study | Honest AI" />
        <meta name="twitter:description" content="92% improvement in communication outcomes with AI agents for speech support." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <SpeechSupportDetail />
        <Footer />
      </main>
    </>
  );
};

export default SpeechSupportDetailPage;