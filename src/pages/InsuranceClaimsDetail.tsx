
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InsuranceClaimsDetail from '@/components/case-studies/InsuranceClaimsDetail';

const InsuranceClaimsDetailPage = () => {
  const { id } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Case Study",
    "name": "Insurance Claims Processing Case Study | AI Automation Success",
    "description": "Detailed case study showing how AI transformed insurance claims processing with 60% faster processing times and 95% accuracy in automated claim assessments",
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
    "industry": "Insurance",
    "keywords": ["insurance claims processing", "AI automation", "claims management", "insurance technology", "automated underwriting"]
  };

  return (
    <>
      <Helmet>
        <title>Insurance Claims Processing Case Study | AI Automation Success | Honest AI</title>
        <meta name="description" content="See how AI revolutionized insurance claims processing with 60% faster processing times, 95% accuracy in automated assessments, and significant cost reductions through intelligent automation." />
        <meta name="keywords" content="insurance claims processing, AI automation, claims management, insurance technology, automated underwriting, claims AI, insurance innovation" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/insurance-claims-processing" />
        
        {/* Open Graph tags */}
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Insurance Claims Processing Case Study | AI Automation Success | Honest AI" />
        <meta property="og:description" content="AI transformed insurance claims with 60% faster processing and 95% accuracy. See the complete automation transformation results." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/insurance-claims-processing" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Insurance Claims Processing Case Study - AI automation success" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Insurance Claims Processing Case Study | AI Automation | Honest AI" />
        <meta name="twitter:description" content="AI automation achieved 60% faster claims processing with 95% accuracy. See the transformation results." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Insurance Claims Processing Case Study" />
        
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
        <InsuranceClaimsDetail caseStudyId={id} />
        <Footer />
      </main>
    </>
  );
};

export default InsuranceClaimsDetailPage;
