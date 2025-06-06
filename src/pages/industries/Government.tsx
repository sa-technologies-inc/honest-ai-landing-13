import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const Government = () => {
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
    "name": "AI Solutions for Government Services",
    "description": "Custom AI agents for government automation, citizen services, and public sector workflows",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "serviceType": "AI Development for Government"
  };

  return (
    <>
      <Helmet>
        <title>AI Agents for Government Services | Automate Citizen Support & Workflow | Honest AI</title>
        <meta name="description" content="Build AI agents that streamline public services—automate citizen interactions, document workflows, and compliance monitoring for government use cases." />
        <link rel="canonical" href="https://www.honestai.us/industries/government" />
        
        <meta property="og:title" content="AI Agents for Government Services | Automate Citizen Support & Workflow" />
        <meta property="og:description" content="Honest AI helps public institutions deploy smart agents to support citizens, process documentation, and ensure faster service delivery." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/industries/government" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="AI Agents for Government Services | Automate Citizen Support & Workflow" />
        <meta name="twitter:description" content="Deploy AI agents for citizen service, compliance tracking, and public sector automation—custom-built by Honest AI." />
        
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
                    Government
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>

        <section className="py-20 md:py-32 bg-[#051836] text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
                Government Solutions
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                Transforming Public Services with <span className="text-primary">AI</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-300 mb-8">
                Empowering government agencies to deliver efficient, transparent, and citizen-centric services through advanced AI solutions.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Example Card 1 */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Citizen Support Automation</h3>
                <p className="text-muted-foreground">
                  Automate responses to common inquiries, provide 24/7 support, and improve citizen satisfaction.
                </p>
              </div>
              
              {/* Example Card 2 */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Document Workflow Optimization</h3>
                <p className="text-muted-foreground">
                  Streamline document processing, reduce manual errors, and accelerate approval cycles.
                </p>
              </div>
              
              {/* Example Card 3 */}
              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-semibold mb-4">Compliance Monitoring</h3>
                <p className="text-muted-foreground">
                  Ensure regulatory compliance, detect anomalies, and mitigate risks with AI-powered monitoring.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Ready to Transform Your Agency with <span className="text-primary">AI</span>?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Contact us today to explore how our AI solutions can help your agency deliver better services, improve efficiency, and enhance citizen engagement.
              </p>
              <a href="/contact" className="inline-block">
                <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-base font-semibold rounded-full transition-colors">
                  Get in Touch
                </button>
              </a>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
};

export default Government;
