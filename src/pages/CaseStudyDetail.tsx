
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyDetail from '@/components/case-studies/CaseStudyDetail';

const CaseStudyDetailPage = () => {
  const { id } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Case Study",
    "name": `AI Implementation Case Study | ${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}`,
    "description": "Detailed case study showcasing successful AI implementation with measurable results and ROI analysis from real-world deployment",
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
    "industry": "Technology",
    "keywords": [`${id} case study`, "AI implementation", "AI success story", "enterprise AI", "business transformation"]
  };

  return (
    <>
      <Helmet>
        <title>{`${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Case Study | AI Implementation Success | Honest AI`}</title>
        <meta name="description" content="Explore detailed case study of successful AI implementation with measurable results, ROI analysis, and key insights from real-world deployment showcasing enterprise transformation." />
        <meta name="keywords" content={`${id} case study, AI implementation, AI success story, enterprise AI, ${id} AI solution, business transformation, artificial intelligence`} />
        
        <link rel="canonical" href={`https://www.honestai.us/case-studies/${id}`} />
        
        {/* Open Graph tags */}
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content={`${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Case Study | AI Implementation Success | Honest AI`} />
        <meta property="og:description" content="Detailed case study of successful AI implementation with measurable results and ROI analysis from real-world deployment." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.honestai.us/case-studies/${id}`} />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${id?.replace(/-/g, ' ')} Case Study - AI implementation success`} />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content={`${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Case Study | Honest AI`} />
        <meta name="twitter:description" content="Detailed case study of successful AI implementation with measurable results and ROI analysis." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content={`${id?.replace(/-/g, ' ')} Case Study`} />
        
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
        <CaseStudyDetail caseStudyId={id} />
        <Footer />
      </main>
    </>
  );
};

export default CaseStudyDetailPage;
