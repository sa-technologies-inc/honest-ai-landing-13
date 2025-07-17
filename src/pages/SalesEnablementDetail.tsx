import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SalesEnablementDetail from '@/components/case-studies/SalesEnablementDetail';

const SalesEnablementDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Transforming Sales Enablement with Generative AI Agents",
    "description": "Empowering revenue teams with AI-powered sales intelligence for faster deal progression, improved team productivity, and enhanced customer engagement.",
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
    "industry": "SaaS",
    "keywords": ["sales enablement AI", "revenue enablement", "sales intelligence", "deal progression", "sales productivity", "customer engagement"]
  };

  return (
    <>
      <Helmet>
        <title>Sales Enablement AI Case Study | Revenue Teams Transformation with AI Agents | Honest AI</title>
        <meta name="description" content="Explore how global revenue enablement platform achieved 78% faster deal closure and 65% improvement in sales team productivity using AI agents for sales intelligence and automation." />
        <meta name="keywords" content="sales enablement AI, revenue enablement, sales intelligence, deal progression AI, sales productivity, customer engagement automation, sales team transformation" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/sales-enablement-ai" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Sales Enablement AI Case Study | Revenue Teams Transformation with AI Agents | Honest AI" />
        <meta property="og:description" content="Global revenue platform achieved 78% faster deal closure with AI agents for sales enablement." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/sales-enablement-ai" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Sales Enablement AI Implementation - Revenue Team Transformation and Productivity" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Sales Enablement AI Case Study | Honest AI" />
        <meta name="twitter:description" content="78% faster deal closure with AI agents for sales enablement and revenue growth." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <SalesEnablementDetail />
        <Footer />
      </main>
    </>
  );
};

export default SalesEnablementDetailPage;