import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PartnershipHero from '@/components/partnerships/PartnershipHero';
import ShareAndEarn from '@/components/partnerships/ShareAndEarn';
import AffiliateSteps from '@/components/partnerships/AffiliateSteps';

const Partnerships = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.state && location.state.scrollToId) {
      const sectionId = location.state.scrollToId;
      const element = document.getElementById(sectionId);
      
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      
      window.history.replaceState({}, document.title);
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Strategic AI Partnerships for Client-Serving Businesses",
    "description": "Serve your clients with powerful AI solutions without building in-house expertise. Partner with Honest AI to co-deliver custom AI agents across industries.",
    "url": "https://www.honestai.us/partnerships",
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    }
  };

  return (
    <>
      <Helmet>
        <title>Strategic AI Partnerships for Client-Serving Businesses | Honest AI</title>
        <meta name="description" content="Serve your clients with powerful AI solutions without building in-house expertise. Partner with Honest AI to co-deliver custom AI agents across industries." />
        <link rel="canonical" href="https://www.honestai.us/partnerships" />
        
        <meta property="og:title" content="Bring AI to Your Clients | Honest AI Strategic Partnerships" />
        <meta property="og:description" content="You serve the clients. We build the AI. Partner with Honest AI to offer tailored AI agent solutions without needing internal AI development teams." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/partnerships" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Bring AI to Your Clients | Honest AI Strategic Partnerships" />
        <meta name="twitter:description" content="Expand your service offering with AI. Honest AI enables you to deliver advanced, custom agents to your clients—without needing AI capabilities in-house." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/2a9f6a9d-c4f2-46a3-ad86-fa5cfecf1bd2.png" />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="keywords" content="AI partnerships, partner program, AI reseller, AI consulting partners, white-label AI, AI affiliate program, business partnerships" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen bg-background">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        
        <section className="bg-gray-50 py-4 border-b">
          <div className="container mx-auto px-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-gray-600 font-medium">
                    Partner Program
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <PartnershipHero />
        <ShareAndEarn />
        <AffiliateSteps />
        <Footer />
      </main>
    </>
  );
};

export default Partnerships;
