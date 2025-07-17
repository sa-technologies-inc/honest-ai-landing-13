import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DrugDiscoveryAutomationDetail from '@/components/case-studies/DrugDiscoveryAutomationDetail';

const DrugDiscoveryAutomationDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Accelerating Drug Discovery with AI Agents for DMTL Automation",
    "description": "Revolutionizing pharmaceutical research with intelligent design-make-test-learn automation, reducing drug discovery timelines by 70% and costs by 80%.",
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
    "industry": "Pharmaceuticals",
    "keywords": ["drug discovery", "pharmaceuticals", "AI agents", "DMTL automation", "molecular design", "synthesis automation", "life sciences"]
  };

  return (
    <>
      <Helmet>
        <title>Drug Discovery Automation Case Study | AI Implementation Success | Honest AI</title>
        <meta name="description" content="Learn how pharmaceutical company accelerated drug discovery with AI agents for design-make-test-learn automation, achieving 70% reduction in timelines and 80% cost savings through intelligent molecular design." />
        <meta name="keywords" content="drug discovery, pharmaceuticals, AI agents, DMTL automation, molecular design, synthesis automation, life sciences, pharmaceutical AI" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/drug-discovery-automation" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Drug Discovery Automation Case Study | AI Implementation Success | Honest AI" />
        <meta property="og:description" content="Pharmaceutical company achieved 70% reduction in drug discovery timelines with AI agents for DMTL automation." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/drug-discovery-automation" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Drug Discovery Automation Case Study - AI-Powered Pharmaceutical Research" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Drug Discovery Automation Case Study | Honest AI" />
        <meta name="twitter:description" content="70% reduction in drug discovery timelines with AI agents for DMTL automation and molecular design." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=1200&q=80" />
        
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
        <DrugDiscoveryAutomationDetail />
        <Footer />
      </main>
    </>
  );
};

export default DrugDiscoveryAutomationDetailPage;