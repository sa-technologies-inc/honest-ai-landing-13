
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ManufacturingDataDetail from '@/components/case-studies/ManufacturingDataDetail';
import { Helmet } from 'react-helmet-async';

const ManufacturingDataDetailPage = () => {
  const { id } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Case Study",
    "name": "Manufacturing Data Integration Case Study | IT-OT Convergence with AI",
    "description": "Comprehensive case study showing how AI-powered integration bridged IT and OT data in manufacturing, achieving unified visibility and 35% efficiency gains",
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
    "industry": "Manufacturing",
    "keywords": ["manufacturing data integration", "IT-OT convergence", "industrial AI", "predictive maintenance", "smart manufacturing"]
  };

  return (
    <>
      <Helmet>
        <title>Manufacturing Data Integration Case Study | IT-OT Convergence with AI | Honest AI</title>
        <meta name="description" content="Discover how AI-powered integration unified IT and OT data in manufacturing, enabling real-time analytics, predictive maintenance, and 35% efficiency gains with complete operational visibility." />
        <meta name="keywords" content="manufacturing data integration, IT-OT convergence, industrial AI, smart manufacturing, predictive maintenance, manufacturing analytics, edge computing" />
        
        <meta property="og:title" content="Manufacturing Data Integration Case Study | IT-OT Convergence | Honest AI" />
        <meta property="og:description" content="See how AI unified IT and OT systems in manufacturing, achieving 35% efficiency gains and complete operational visibility with real-time analytics." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/manufacturing-data-integration" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/photo-1518770660439-4636190af475" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Manufacturing Data Integration Case Study | IT-OT Convergence | Honest AI" />
        <meta name="twitter:description" content="AI-powered integration achieved 35% efficiency gains in manufacturing with unified IT-OT visibility." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/photo-1518770660439-4636190af475" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://www.honestai.us/case-studies/manufacturing-data-integration" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <ManufacturingDataDetail caseStudyId={id} />
        <Footer />
      </main>
    </>
  );
};

export default ManufacturingDataDetailPage;
