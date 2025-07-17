import { Helmet } from 'react-helmet-async';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HealthcareKnowledgeDetail from '@/components/case-studies/HealthcareKnowledgeDetail';

const HealthcareKnowledgeDetailPage = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": "Boosting Knowledge Access and Engineering Productivity with AI Agents",
    "description": "Improving operational efficiency for one of the largest healthcare information networks with AI-powered knowledge access and developer productivity tools.",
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
    "industry": "Healthcare Technology",
    "keywords": ["healthcare AI", "knowledge management", "engineering productivity", "code review", "HIPAA compliance"]
  };

  return (
    <>
      <Helmet>
        <title>Healthcare AI Case Study | Knowledge Access & Engineering Productivity | Honest AI</title>
        <meta name="description" content="See how largest healthcare information network achieved 75% improvement in code review efficiency and 63% reduction in documentation search time using AI agents for knowledge access and productivity." />
        <meta name="keywords" content="healthcare AI, knowledge management, engineering productivity, code review efficiency, HIPAA compliance, healthcare technology" />
        
        <link rel="canonical" href="https://www.honestai.us/case-studies/healthcare-knowledge-productivity" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Healthcare AI Case Study | Knowledge Access & Engineering Productivity | Honest AI" />
        <meta property="og:description" content="Healthcare network achieved 75% improvement in code review efficiency with AI agents for knowledge access." />
        <meta property="og:type" content="article" />
        <meta property="og:url" content="https://www.honestai.us/case-studies/healthcare-knowledge-productivity" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Healthcare AI Implementation - Knowledge Access and Productivity" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:title" content="Healthcare AI Case Study | Honest AI" />
        <meta name="twitter:description" content="75% improvement in code review efficiency with AI agents for knowledge access." />
        <meta name="twitter:image" content="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        <HealthcareKnowledgeDetail />
        <Footer />
      </main>
    </>
  );
};

export default HealthcareKnowledgeDetailPage;