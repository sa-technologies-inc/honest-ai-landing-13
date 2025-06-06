import { Helmet } from 'react-helmet-async';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogInsights from '@/components/BlogInsights';

const Blogs = () => {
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
    "@type": "Blog",
    "name": "Honest AI Blog",
    "description": "Read insights, use cases, and strategic guidance on AI adoption. Explore how Honest AI is transforming industries through domain-specific AI agents.",
    "url": "https://www.honestai.us/blogs",
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    }
  };

  return (
    <>
      <Helmet>
        <title>AI Strategy & Industry Insights Blog | Honest AI</title>
        <meta name="description" content="Read insights, use cases, and strategic guidance on AI adoption. Explore how Honest AI is transforming industries through domain-specific AI agents." />
        <link rel="canonical" href="https://www.honestai.us/blogs" />
        
        <meta property="og:title" content="AI Strategy & Industry Insights Blog | Honest AI" />
        <meta property="og:description" content="Discover articles on AI agent use cases, deployment strategies, and industry-specific innovation. Updated regularly by the team at Honest AI." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/blogs" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/d3008e44-294f-4d61-b2ae-b84867831ed8.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Strategy & Industry Insights Blog | Honest AI" />
        <meta name="twitter:description" content="Follow the Honest AI blog for expert content on AI implementation, smart agents, and cross-industry adoption." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/d3008e44-294f-4d61-b2ae-b84867831ed8.png" />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <meta name="keywords" content="AI blog, AI insights, artificial intelligence articles, AI strategy, business AI, AI implementation, AI trends, machine learning insights" />
        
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
                    Blogs
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        <section id="blogs-hero" className="py-20 md:py-32 bg-[#051836] text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                AI <span className="text-primary">Insights</span> & Strategy
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Explore the latest trends, case studies, and strategic insights on AI implementation
                across industries. Learn from our experience and stay ahead of the curve.
              </p>
            </div>
          </div>
        </section>
        
        <BlogInsights />
        
        <Footer />
      </main>
    </>
  );
};

export default Blogs;
