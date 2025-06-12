
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RetailMLOpsDetail from '@/components/case-studies/RetailMLOpsDetail';

const RetailMLOpsDetailPage = () => {
  const { id } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Case Study",
    "name": "Retail MLOps Case Study | AI-Powered Operations at Scale",
    "description": "Comprehensive case study showcasing MLOps implementation in retail with automated model deployment, real-time monitoring, and scalable AI operations",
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
    "industry": "Retail",
    "keywords": ["retail MLOps", "AI operations", "machine learning deployment", "retail automation", "AI scalability"]
  };

  return (
    <>
      <Helmet>
        <title>Retail MLOps Case Study | AI-Powered Operations at Scale | Honest AI</title>
        <meta name="description" content="Discover how MLOps transformed retail operations with automated AI model deployment, real-time monitoring, and scalable machine learning infrastructure achieving 45% operational efficiency gains." />
        <meta name="keywords" content="retail MLOps, AI operations, machine learning deployment, retail automation, AI scalability, ML pipeline, retail technology" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/retail-mlops" />
        
        {/* Open Graph tags */}
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Retail MLOps Case Study | AI-Powered Operations at Scale | Honest AI" />
        <meta property="og:description" content="MLOps implementation transformed retail operations with 45% efficiency gains through automated AI deployment and real-time monitoring." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/retail-mlops" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Retail MLOps Case Study - AI operations at scale" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Retail MLOps Case Study | AI-Powered Operations | Honest AI" />
        <meta name="twitter:description" content="MLOps transformed retail operations with 45% efficiency gains through automated AI deployment and monitoring." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Retail MLOps Case Study" />
        
        {/* Additional meta tags */}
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
        <RetailMLOpsDetail caseStudyId={id} />
        <Footer />
      </main>
    </>
  );
};

export default RetailMLOpsDetailPage;
