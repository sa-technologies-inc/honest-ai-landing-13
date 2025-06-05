
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ArrowRight, Calendar, FileText, Shield, MessageSquare, Settings, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Pharmaceuticals = () => {
  const location = useLocation();

  useEffect(() => {
    // Handle navigation with scroll to specific section
    if (location.state?.scrollToId) {
      const element = document.getElementById(location.state.scrollToId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth'
          });
        }, 100);
      }
    } else {
      // Default scroll to top
      window.scrollTo(0, 0);
    }
  }, [location]);

  const aiAgents = [
    {
      icon: <Calendar className="h-8 w-8 text-primary" />,
      title: "Clinical Trial Matching AI",
      description: "Identifies eligible patients from structured and unstructured data, accelerating enrollment timelines."
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: "Regulatory Document AI",
      description: "Classifies, extracts, and validates clinical and compliance documentation for faster FDA/EMA submission readiness."
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Pharmacovigilance Assistant",
      description: "Monitors safety reports, adverse events, and social signals to proactively detect drug risks."
    },
    {
      icon: <MessageSquare className="h-8 w-8 text-primary" />,
      title: "Medical Affairs Query Bot",
      description: "Provides fast, compliant answers to HCP and internal queries based on regulatory-approved materials."
    },
    {
      icon: <Settings className="h-8 w-8 text-primary" />,
      title: "Manufacturing Quality AI",
      description: "Detects batch anomalies and equipment deviations in real time using predictive analytics."
    },
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: "Supply Chain Visibility Engine",
      description: "Anticipates disruptions, allocates raw materials intelligently, and ensures GMP compliance across nodes."
    }
  ];

  const expectations = [
    "62% reduction in time to identify eligible trial participants",
    "90% automation of regulatory document handling",
    "Up to 45% decrease in pharmacovigilance triage time",
    "End-to-end data integrity compliant with GxP and 21 CFR Part 11"
  ];

  const caseStudyResults = [
    "Trial recruitment time reduced by 47%",
    "Submission prep time cut by 58%",
    "9-month acceleration to commercial launch"
  ];

  const whyChooseUs = [
    "Delivered in weeks with validated GxP workflows",
    "Integrates with Veeva Vault, Medidata, Oracle Clinical, SAP",
    "Fully auditable and explainable for FDA/EMA reviews",
    "Built for data integrity, compliance, and security"
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section id="pharmaceuticals-hero" className="pt-24 pb-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
              Pharmaceuticals & Life Sciences
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-gray-900">
              AI That Accelerates Drug Discovery, Compliance, and Patient Safety
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
              Enhance clinical operations, automate regulatory workflows, and streamline manufacturing — with pharmaceutical-grade AI agents delivered in weeks.
            </p>
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              onClick={() => window.open('https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/?ismsaljsauthenabled=true', '_blank')}
            >
              Start Your AI Pilot
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* AI Agents Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              AI Agents Built for Pharma & Life Sciences
            </h2>
            <p className="text-lg text-muted-foreground">
              Specialized AI solutions designed to meet the unique challenges of pharmaceutical and life sciences operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {aiAgents.map((agent, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 hover:border-primary/30 group"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors duration-300">
                    {agent.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-center group-hover:text-primary transition-colors duration-300">
                  {agent.title}
                </h3>
                <p className="text-muted-foreground text-center text-sm leading-relaxed">
                  {agent.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What You Can Expect Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              What You Can Expect
            </h2>
            <p className="text-lg text-muted-foreground">
              Measurable improvements in pharmaceutical operations with enterprise-grade compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {expectations.map((expectation, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 mr-4 flex-shrink-0 group-hover:scale-150 transition-transform duration-300"></div>
                  <p className="text-gray-700 font-medium">
                    {expectation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Case Study: Global Biopharma Leader
              </h2>
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl p-8 md:p-12 shadow-lg">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Challenge */}
                <div className="text-center lg:text-left">
                  <h3 className="text-xl font-semibold mb-4 text-red-600">Challenge</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Slow patient recruitment and manual regulatory QA were delaying market entry.
                  </p>
                </div>

                {/* Solution */}
                <div className="text-center lg:text-left">
                  <h3 className="text-xl font-semibold mb-4 text-blue-600">Solution</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Honest AI deployed Clinical Trial Matching and Regulatory Document AI agents integrated with EDC and CTMS platforms.
                  </p>
                </div>

                {/* Results */}
                <div className="text-center lg:text-left">
                  <h3 className="text-xl font-semibold mb-4 text-green-600">Results</h3>
                  <ul className="space-y-2">
                    {caseStudyResults.map((result, index) => (
                      <li key={index} className="text-gray-700 text-sm flex items-start">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Why Honest AI for Pharmaceuticals?
            </h2>
            <p className="text-lg text-muted-foreground">
              Enterprise-grade AI solutions built specifically for pharmaceutical compliance and security requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            {whyChooseUs.map((reason, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg border border-blue-100 hover:shadow-xl transition-all duration-300 hover:scale-105 group"
              >
                <div className="flex items-start">
                  <div className="w-2 h-2 bg-primary rounded-full mt-3 mr-4 flex-shrink-0 group-hover:scale-150 transition-transform duration-300"></div>
                  <p className="text-gray-700 font-medium">
                    {reason}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-semibold mb-6">Accelerate innovation without compromising compliance</h3>
            <Button 
              size="lg" 
              className="text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              onClick={() => window.open('https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/?ismsaljsauthenabled=true', '_blank')}
            >
              Start Your AI Pilot
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pharmaceuticals;
