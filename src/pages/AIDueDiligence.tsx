import { Helmet } from 'react-helmet-async';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Shield, Search, FileText, TrendingUp, Clock, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AIDueDiligence = () => {
  return (
    <>
      <Helmet>
        <title>AI Due Diligence Agents | Automated Financial Risk Assessment | HonestAI</title>
        <meta name="description" content="Transform your due diligence process with HonestAI's intelligent agents. Automate financial risk assessment, compliance verification, and investment analysis with 95% accuracy and 80% faster processing." />
        <meta name="keywords" content="AI due diligence, financial risk assessment, automated compliance, investment analysis, regulatory compliance, financial AI agents" />
        <link rel="canonical" href="https://honestai.app/ai-due-diligence" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="AI Due Diligence Agents | Automated Financial Risk Assessment | HonestAI" />
        <meta property="og:description" content="Transform your due diligence process with HonestAI's intelligent agents. Automate financial risk assessment, compliance verification, and investment analysis with 95% accuracy and 80% faster processing." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.app/ai-due-diligence" />
        <meta property="og:image" content="https://honestai.app/og-image.png" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Due Diligence Agents | Automated Financial Risk Assessment | HonestAI" />
        <meta name="twitter:description" content="Transform your due diligence process with HonestAI's intelligent agents. Automate financial risk assessment, compliance verification, and investment analysis with 95% accuracy and 80% faster processing." />
        <meta name="twitter:image" content="https://honestai.app/og-image.png" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "AI Due Diligence Agents",
            "description": "Automated financial risk assessment and compliance verification using AI agents",
            "provider": {
              "@type": "Organization",
              "name": "HonestAI",
              "url": "https://honestai.app"
            },
            "serviceType": "Financial Technology",
            "areaServed": "Global",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "AI Due Diligence Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Automated Risk Assessment"
                  }
                },
                {
                  "@type": "Offer", 
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Compliance Verification"
                  }
                }
              ]
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
        {/* Hero Section */}
        <section className="relative pt-32 pb-16 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-4xl mx-auto mb-16">
              <Badge variant="outline" className="mb-4 text-primary border-primary/20">
                Featured AI Agent
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                AI Due Diligence
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Transform your due diligence process with intelligent AI agents that automate financial risk assessment, 
                compliance verification, and investment analysis with unprecedented accuracy and speed.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Start Your Assessment
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg">
                  View Demo
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">95%</div>
                  <p className="text-sm text-muted-foreground">Risk Assessment Accuracy</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">80%</div>
                  <p className="text-sm text-muted-foreground">Faster Processing</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <p className="text-sm text-muted-foreground">Continuous Monitoring</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Capabilities */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Core Capabilities</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our AI agents deliver comprehensive due diligence across all critical areas
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Risk Assessment</h3>
                  <p className="text-muted-foreground mb-4">
                    Automated evaluation of financial, operational, and regulatory risks with real-time scoring.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Credit risk analysis</li>
                    <li>• Market risk evaluation</li>
                    <li>• Operational risk scoring</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Search className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Document Analysis</h3>
                  <p className="text-muted-foreground mb-4">
                    Intelligent extraction and analysis of key information from financial documents.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Financial statement analysis</li>
                    <li>• Contract review</li>
                    <li>• Regulatory filing analysis</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <FileText className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Compliance Verification</h3>
                  <p className="text-muted-foreground mb-4">
                    Automated checking of regulatory compliance across multiple jurisdictions.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• AML/KYC compliance</li>
                    <li>• Regulatory adherence</li>
                    <li>• Policy verification</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <TrendingUp className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Investment Analysis</h3>
                  <p className="text-muted-foreground mb-4">
                    Comprehensive investment opportunity evaluation and recommendation engine.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Valuation modeling</li>
                    <li>• Market analysis</li>
                    <li>• ROI projections</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Clock className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Real-time Monitoring</h3>
                  <p className="text-muted-foreground mb-4">
                    Continuous monitoring of portfolio companies and investment targets.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Performance tracking</li>
                    <li>• Alert systems</li>
                    <li>• Trend analysis</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Quality Assurance</h3>
                  <p className="text-muted-foreground mb-4">
                    Multi-layer validation ensuring accuracy and reliability of all assessments.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Data validation</li>
                    <li>• Cross-verification</li>
                    <li>• Audit trails</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Industry Applications */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Industry Applications</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tailored solutions for diverse financial sectors
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Private Equity & Venture Capital</h3>
                  <p className="text-muted-foreground mb-4">
                    Streamline investment evaluation with automated due diligence workflows.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Target company assessment</li>
                    <li>• Market opportunity analysis</li>
                    <li>• Management team evaluation</li>
                    <li>• Exit strategy planning</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Investment Banking</h3>
                  <p className="text-muted-foreground mb-4">
                    Accelerate deal processes with comprehensive financial analysis.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• M&A transaction support</li>
                    <li>• IPO readiness assessment</li>
                    <li>• Credit analysis</li>
                    <li>• Regulatory compliance</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Asset Management</h3>
                  <p className="text-muted-foreground mb-4">
                    Enhance portfolio management with continuous risk monitoring.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Portfolio risk assessment</li>
                    <li>• ESG compliance monitoring</li>
                    <li>• Performance attribution</li>
                    <li>• Regulatory reporting</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Corporate Finance</h3>
                  <p className="text-muted-foreground mb-4">
                    Support strategic decisions with comprehensive financial intelligence.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Counterparty risk assessment</li>
                    <li>• Acquisition target screening</li>
                    <li>• Financial planning support</li>
                    <li>• Treasury risk management</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Transform Your Due Diligence Process?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join leading financial institutions using AI to accelerate and enhance their due diligence workflows.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Start Your AI Journey
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">Schedule Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AIDueDiligence;