import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const Insurance = () => {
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
    "name": "AI Solutions for Insurance Industry",
    "description": "Custom AI agents for insurance automation, claims processing, underwriting, and customer service",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "serviceType": "AI Development for Insurance"
  };

  return (
    <>
      <Helmet>
        <title>AI Agents for Insurance | Claims, Underwriting & Support Automation | Honest AI</title>
        <meta name="description" content="Streamline insurance operations with custom AI agents built for claims automation, fraud detection, underwriting analysis, and customer service." />
        <link rel="canonical" href="https://www.honestai.us/industries/insurance" />
        
        <meta property="og:title" content="AI Agents for Insurance | Claims, Underwriting & Support Automation" />
        <meta property="og:description" content="Honest AI builds domain-specific agents to automate insurance workflows—claims handling, compliance, policy servicing, and customer experience." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/industries/insurance" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="AI Agents for Insurance | Claims, Underwriting & Support Automation" />
        <meta name="twitter:description" content="Deploy smart AI agents for faster claims, better underwriting, and always-on policyholder support—built by Honest AI for insurers." />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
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
                    Insurance
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section className="bg-white py-20 md:py-32">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              {/* Text Content */}
              <div>
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
                  AI Solutions for <span className="text-primary">Insurance</span>
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Transform your insurance operations with AI-powered solutions. Automate claims processing,
                  enhance underwriting accuracy, and improve customer service with our custom AI agents.
                </p>
                <Link to="/contact" className="inline-block">
                  {/* Replace with your actual Button component */}
                  <button className="bg-primary text-white py-3 px-6 rounded-full font-medium hover:bg-primary/90 transition-colors">
                    Get Started
                  </button>
                </Link>
              </div>
              
              {/* Image */}
              <div>
                <img
                  src="/lovable-uploads/59640997-7925-419a-999f-4019c7298994.png"
                  alt="AI in Insurance"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Key Benefits Section */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              Key Benefits of AI in Insurance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Benefit 1 */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Automated Claims Processing</h3>
                <p className="text-muted-foreground">
                  Speed up claims processing with AI-driven automation, reducing turnaround time and improving
                  customer satisfaction.
                </p>
              </div>
              
              {/* Benefit 2 */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Enhanced Underwriting Accuracy</h3>
                <p className="text-muted-foreground">
                  Improve underwriting accuracy with AI algorithms that analyze vast datasets to assess risk and
                  predict outcomes.
                </p>
              </div>
              
              {/* Benefit 3 */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">Improved Customer Service</h3>
                <p className="text-muted-foreground">
                  Provide personalized and efficient customer service with AI-powered chatbots and virtual assistants
                  available 24/7.
                </p>
              </div>
            </div>
          </div>
        </section>
        
        {/* AI Solutions Section */}
        <section className="bg-white py-16 md:py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              Our AI Solutions for Insurance
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Solution 1 */}
              <div className="bg-gray-50 rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">AI-Powered Claims Automation</h3>
                <p className="text-muted-foreground mb-4">
                  Automate the end-to-end claims process, from initial submission to final settlement, with AI
                  algorithms that can analyze documents, detect fraud, and expedite payouts.
                </p>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>Document Analysis</li>
                  <li>Fraud Detection</li>
                  <li>Automated Payouts</li>
                </ul>
              </div>
              
              {/* Solution 2 */}
              <div className="bg-gray-50 rounded-lg shadow-md p-6">
                <h3 className="text-xl font-semibold mb-4">AI-Driven Underwriting Analysis</h3>
                <p className="text-muted-foreground mb-4">
                  Enhance underwriting accuracy and efficiency with AI algorithms that can analyze vast datasets,
                  assess risk, and predict outcomes.
                </p>
                <ul className="list-disc pl-5 text-muted-foreground">
                  <li>Risk Assessment</li>
                  <li>Predictive Modeling</li>
                  <li>Data Analysis</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        
        {/* Testimonials Section */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">
              What Our Clients Say
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Testimonial 1 */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-muted-foreground italic mb-4">
                  "Honest AI's solutions have transformed our claims processing, reducing turnaround time and
                  improving customer satisfaction."
                </p>
                <p className="font-medium">- John Smith, CEO of Insurance Co.</p>
              </div>
              
              {/* Testimonial 2 */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <p className="text-muted-foreground italic mb-4">
                  "We've seen a significant improvement in underwriting accuracy and efficiency with Honest AI's
                  AI-driven solutions."
                </p>
                <p className="font-medium">- Jane Doe, Head of Underwriting at InsureTech</p>
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
};

export default Insurance;
