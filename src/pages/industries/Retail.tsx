import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const Retail = () => {
  const location = useLocation();
  const initialRender = useRef(true);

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
    } else if (initialRender.current) {
      window.scrollTo(0, 0);
      initialRender.current = false;
    }
  }, [location]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Solutions for Retail Industry",
    "description": "Custom AI agents for retail automation, customer service, inventory management, and analytics",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "serviceType": "AI Development for Retail"
  };

  return (
    <>
      <Helmet>
        <title>AI Agents for Retail | Automate Inventory, Support & Insights | Honest AI</title>
        <meta name="description" content="Deploy AI agents tailored for retail—from automated customer service and demand forecasting to smart pricing and inventory optimization." />
        <link rel="canonical" href="https://www.honestai.us/industries/retail" />
        
        <meta property="og:title" content="AI Agents for Retail | Automate Inventory, Support & Insights" />
        <meta property="og:description" content="Explore how Honest AI helps retailers optimize operations with domain-specific AI agents. Improve support, pricing, supply chain and more." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/industries/retail" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="AI Agents for Retail | Automate Inventory, Support & Insights" />
        <meta name="twitter:description" content="Discover AI agents built for retail workflows—automate pricing, logistics, customer interactions, and demand planning with Honest AI." />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen" id="retail-hero">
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
                  <BreadcrumbLink asChild>
                    <Link to="/industries" className="text-blue-600 hover:text-blue-800 font-medium">
                      Industries
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-gray-600 font-medium">
                    Retail
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section className="relative py-24 bg-background">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src="/lovable-uploads/981aedf5-8cd9-4539-8c47-280bcd683c27.png"
              alt="Retail AI Solutions"
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/95 to-background"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Text Content */}
              <div className="text-center md:text-left">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                  <span className="text-primary">AI Agents</span> for Retail
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Transform your retail operations with AI-powered solutions. Automate customer service, optimize inventory, and gain actionable insights.
                </p>
                <Link to="/contact">
                  {/* Replace with your actual Button component */}
                  <button className="bg-primary text-white py-3 px-8 rounded-full font-medium hover:bg-primary/90 transition-colors">
                    Get Started
                  </button>
                </Link>
              </div>
              
              {/* Image */}
              <div>
                <img
                  src="/lovable-uploads/a5115079-df85-43a1-aa1c-5baa193a287b.png"
                  alt="AI in Retail"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Key Benefits Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8">
              Key Benefits of AI in Retail
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Benefit 1 */}
              <div className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">Enhanced Customer Experience</h3>
                <p className="text-muted-foreground">
                  Provide personalized shopping experiences and instant support with AI-powered chatbots and virtual assistants.
                </p>
              </div>
              
              {/* Benefit 2 */}
              <div className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">Optimized Inventory Management</h3>
                <p className="text-muted-foreground">
                  Predict demand, reduce stockouts, and minimize waste with AI-driven inventory forecasting and optimization.
                </p>
              </div>
              
              {/* Benefit 3 */}
              <div className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">Data-Driven Insights</h3>
                <p className="text-muted-foreground">
                  Gain actionable insights into customer behavior, market trends, and operational efficiency with AI-powered analytics.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* AI Solutions Section */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8">
              Our AI Solutions for Retail
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Solution 1 */}
              <div className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">AI Chatbots for Customer Service</h3>
                <p className="text-muted-foreground mb-4">
                  Automate customer support, answer FAQs, and resolve issues instantly with AI-powered chatbots.
                </p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>24/7 availability</li>
                  <li>Personalized responses</li>
                  <li>Seamless issue resolution</li>
                </ul>
              </div>
              
              {/* Solution 2 */}
              <div className="bg-card rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-2">AI-Powered Inventory Optimization</h3>
                <p className="text-muted-foreground mb-4">
                  Optimize inventory levels, reduce stockouts, and minimize waste with AI-driven forecasting.
                </p>
                <ul className="list-disc list-inside text-muted-foreground">
                  <li>Demand forecasting</li>
                  <li>Automated replenishment</li>
                  <li>Waste reduction</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="py-16 bg-muted">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-8">
              What Our Clients Say
            </h2>
            {/* Replace with your actual testimonial components */}
            <div className="text-center">
              <p className="text-muted-foreground italic">
                "Honest AI has transformed our retail operations. Their AI solutions have improved customer satisfaction and optimized our inventory management."
              </p>
              <p className="font-medium mt-2">
                - John Doe, CEO of Retail Company
              </p>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
};

export default Retail;
