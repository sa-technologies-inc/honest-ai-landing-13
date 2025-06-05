
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyDetail from '@/components/case-studies/CaseStudyDetail';
import { Helmet } from 'react-helmet-async';

const CaseStudyDetailPage = () => {
  const { id } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Case Study",
    "name": `AI Implementation Case Study | ${id}`,
    "description": "Detailed case study showcasing successful AI implementation with measurable results and ROI",
    "author": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    }
  };

  return (
    <>
      <Helmet>
        <title>{`${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Case Study | AI Implementation Success | Honest AI`}</title>
        <meta name="description" content="Explore detailed case study of successful AI implementation with measurable results, ROI analysis, and key insights from real-world deployment." />
        <meta name="keywords" content={`${id} case study, AI implementation, AI success story, enterprise AI, ${id} AI solution, business transformation`} />
        
        <meta property="og:title" content={`${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Case Study | Honest AI`} />
        <meta property="og:description" content="Explore detailed case study of successful AI implementation with measurable results and ROI analysis." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://honestai.lovable.app/case-studies/${id}`} />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`${id?.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} Case Study | Honest AI`} />
        <meta name="twitter:description" content="Explore detailed case study of successful AI implementation." />
        <meta name="twitter:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href={`https://honestai.lovable.app/case-studies/${id}`} />
        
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
