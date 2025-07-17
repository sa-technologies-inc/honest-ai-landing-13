import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DrugDiscoveryAutomationDetail from '@/components/case-studies/DrugDiscoveryAutomationDetail';

const DrugDiscoveryAutomationDetailPage = () => {
  return (
    <>
      <Helmet>
        <title>Drug Discovery Automation Case Study | AI Implementation Success | Honest AI</title>
        <meta name="description" content="Explore how we accelerated drug discovery with AI agents for design-make-test-learn automation, reducing timelines by 70% and costs by 80%." />
        <meta name="keywords" content="drug discovery, pharmaceuticals, AI agents, DMTL automation, molecular design, synthesis automation, life sciences" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/drug-discovery-automation" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Drug Discovery Automation Case Study | AI Implementation Success | Honest AI" />
        <meta property="og:description" content="Accelerating drug discovery with AI agents for design-make-test-learn automation." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/drug-discovery-automation" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Drug Discovery Automation Case Study" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Drug Discovery Automation Case Study | Honest AI" />
        <meta name="twitter:description" content="AI-powered drug discovery automation with DMTL." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&q=80" />
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <DrugDiscoveryAutomationDetail />
        <Footer />
      </main>
    </>
  );
};

export default DrugDiscoveryAutomationDetailPage;