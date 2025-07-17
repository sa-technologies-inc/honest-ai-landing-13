import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FinancialCrimeDetail from '@/components/case-studies/FinancialCrimeDetail';

const FinancialCrimeDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Combating Financial Crime with AI Agents for Real-Time Risk Detection",
    "description": "Modernizing financial crime detection with intelligent AI systems for enhanced compliance, real-time risk assessment, and automated fraud prevention.",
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
    "keywords": ["financial crime detection", "fraud prevention AI", "compliance automation", "risk assessment", "anti-money laundering", "financial security"]
  };

  return (
    <>
      <Helmet>
        <title>Financial Crime AI Case Study | Real-Time Risk Detection with AI Agents | Honest AI</title>
        <meta name="description" content="Learn how major financial institution achieved 94% improvement in fraud detection accuracy and 80% reduction in false positives using AI agents for real-time financial crime prevention." />
        <meta name="keywords" content="financial crime AI, fraud detection, compliance automation, risk assessment AI, anti-money laundering, financial security, real-time detection" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/financial-crime-ai" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Financial Crime AI Case Study | Real-Time Risk Detection with AI Agents | Honest AI" />
        <meta property="og:description" content="Major financial institution achieved 94% improvement in fraud detection accuracy with AI agents." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/financial-crime-ai" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Financial Crime AI Implementation - Real-Time Risk Detection and Compliance" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Financial Crime AI Case Study | Honest AI" />
        <meta name="twitter:description" content="94% improvement in fraud detection accuracy with AI agents for financial crime prevention." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <FinancialCrimeDetail />
        <Footer />
      </main>
    </>
  );
};

export default FinancialCrimeDetailPage;