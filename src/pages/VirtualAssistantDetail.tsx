
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VirtualAssistantDetail from '@/components/case-studies/VirtualAssistantDetail';
import { Helmet } from 'react-helmet-async';

const VirtualAssistantDetailPage = () => {
  const { id } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Case Study",
    "name": "Virtual Assistant Banking Case Study | AI Customer Engagement",
    "description": "Detailed case study showcasing how a leading digital-first bank transformed customer engagement with AI-powered virtual assistant achieving 98% accuracy and handling 1.4M+ queries annually",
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
    "industry": "Financial Services",
    "keywords": ["virtual assistant", "banking AI", "customer engagement", "conversational AI", "financial services automation"]
  };

  return (
    <>
      <Helmet>
        <title>Virtual Assistant Banking Case Study | AI Customer Engagement Success | Honest AI</title>
        <meta name="description" content="See how a leading digital-first bank transformed customer engagement with AI-powered virtual assistant achieving 98% accuracy, handling 1.4M+ queries annually, and increasing satisfaction by 25%." />
        <meta name="keywords" content="virtual assistant banking, AI customer service, conversational AI banking, digital banking transformation, AI virtual assistant case study, banking automation" />
        
        <meta property="og:title" content="Virtual Assistant Banking Case Study | AI Customer Engagement Success | Honest AI" />
        <meta property="og:description" content="Discover how AI-powered virtual assistant revolutionized digital banking with 98% accuracy and 1.4M+ queries handled annually. Real results from conversational AI implementation." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/virtual-assistant-banking" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Virtual Assistant Banking Case Study | AI Customer Engagement | Honest AI" />
        <meta name="twitter:description" content="AI virtual assistant achieved 98% accuracy handling 1.4M+ banking queries annually. See the transformation results." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://www.honestai.us/case-studies/virtual-assistant-banking" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <VirtualAssistantDetail caseStudyId={id} />
        <Footer />
      </main>
    </>
  );
};

export default VirtualAssistantDetailPage;
