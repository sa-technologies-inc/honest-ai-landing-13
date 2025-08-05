import { Helmet } from 'react-helmet-async';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, DollarSign, Shield, Users, BarChart3, Zap, Brain, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AIFinServ = () => {
  return (
    <>
      <Helmet>
        <title>AI Financial Services Agents | Intelligent Banking & FinTech Solutions | HonestAI</title>
        <meta name="description" content="Revolutionize financial services with HonestAI's intelligent agents. Automate trading, risk management, customer service, and compliance with 99% uptime and 70% cost reduction." />
        <meta name="keywords" content="AI financial services, fintech automation, intelligent banking, trading algorithms, risk management AI, financial AI agents" />
        <link rel="canonical" href="https://honestai.app/ai-finserv" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="AI Financial Services Agents | Intelligent Banking & FinTech Solutions | HonestAI" />
        <meta property="og:description" content="Revolutionize financial services with HonestAI's intelligent agents. Automate trading, risk management, customer service, and compliance with 99% uptime and 70% cost reduction." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.app/ai-finserv" />
        <meta property="og:image" content="https://honestai.app/og-image.png" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Financial Services Agents | Intelligent Banking & FinTech Solutions | HonestAI" />
        <meta name="twitter:description" content="Revolutionize financial services with HonestAI's intelligent agents. Automate trading, risk management, customer service, and compliance with 99% uptime and 70% cost reduction." />
        <meta name="twitter:image" content="https://honestai.app/og-image.png" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "AI Financial Services Agents",
            "description": "Intelligent automation for banking, trading, and financial technology operations",
            "provider": {
              "@type": "Organization",
              "name": "HonestAI",
              "url": "https://honestai.app"
            },
            "serviceType": "Financial Technology",
            "areaServed": "Global",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "AI FinServ Solutions",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Automated Trading Systems"
                  }
                },
                {
                  "@type": "Offer", 
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Risk Management Automation"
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
                AI FinServ
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Revolutionize your financial services with intelligent AI agents that automate trading, 
                risk management, customer service, and compliance operations with unprecedented efficiency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Transform Your Operations
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg">
                  View Solutions
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">99.9%</div>
                  <p className="text-sm text-muted-foreground">System Uptime</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">70%</div>
                  <p className="text-sm text-muted-foreground">Cost Reduction</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">10x</div>
                  <p className="text-sm text-muted-foreground">Faster Processing</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Solutions */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Financial AI Solutions</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                End-to-end automation for modern financial institutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <DollarSign className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Automated Trading</h3>
                  <p className="text-muted-foreground mb-4">
                    Intelligent trading algorithms that execute optimal strategies across multiple markets.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• High-frequency trading</li>
                    <li>• Portfolio optimization</li>
                    <li>• Market making strategies</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Risk Management</h3>
                  <p className="text-muted-foreground mb-4">
                    Real-time risk assessment and mitigation across all financial operations.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Credit risk modeling</li>
                    <li>• Market risk analysis</li>
                    <li>• Operational risk monitoring</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Customer Intelligence</h3>
                  <p className="text-muted-foreground mb-4">
                    AI-powered customer insights and personalized financial recommendations.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Behavioral analysis</li>
                    <li>• Personalization engine</li>
                    <li>• Churn prediction</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <BarChart3 className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Regulatory Compliance</h3>
                  <p className="text-muted-foreground mb-4">
                    Automated compliance monitoring and reporting across global regulations.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• AML/KYC automation</li>
                    <li>• Regulatory reporting</li>
                    <li>• Fraud detection</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Zap className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Process Automation</h3>
                  <p className="text-muted-foreground mb-4">
                    Streamline back-office operations with intelligent workflow automation.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Trade settlement</li>
                    <li>• Document processing</li>
                    <li>• Reconciliation</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Brain className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Predictive Analytics</h3>
                  <p className="text-muted-foreground mb-4">
                    Advanced forecasting and trend analysis for strategic decision making.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Market forecasting</li>
                    <li>• Credit scoring</li>
                    <li>• Investment insights</li>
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
                Tailored AI solutions for every financial sector
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Investment Banking</h3>
                  <p className="text-muted-foreground mb-4">
                    Accelerate deal processes and enhance client services with AI automation.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Deal origination and screening</li>
                    <li>• Pitch book generation</li>
                    <li>• Market research automation</li>
                    <li>• Client relationship management</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Retail Banking</h3>
                  <p className="text-muted-foreground mb-4">
                    Transform customer experience with personalized AI-driven services.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Intelligent chatbots</li>
                    <li>• Loan underwriting automation</li>
                    <li>• Personalized product recommendations</li>
                    <li>• Fraud prevention systems</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Asset Management</h3>
                  <p className="text-muted-foreground mb-4">
                    Optimize portfolio performance with AI-driven investment strategies.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Algorithmic trading systems</li>
                    <li>• Portfolio optimization</li>
                    <li>• Risk management automation</li>
                    <li>• Performance attribution</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Insurance</h3>
                  <p className="text-muted-foreground mb-4">
                    Modernize insurance operations with intelligent automation and analytics.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Claims processing automation</li>
                    <li>• Underwriting optimization</li>
                    <li>• Risk assessment models</li>
                    <li>• Customer service automation</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Technology Stack */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Technology Stack</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Built on cutting-edge AI and financial technology infrastructure
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Brain className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Machine Learning</h4>
                  <p className="text-sm text-muted-foreground">Advanced ML models for pattern recognition and prediction</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Zap className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Real-time Processing</h4>
                  <p className="text-sm text-muted-foreground">Ultra-low latency systems for high-frequency operations</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Shield className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Enterprise Security</h4>
                  <p className="text-sm text-muted-foreground">Bank-grade security with end-to-end encryption</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <BarChart3 className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Analytics Engine</h4>
                  <p className="text-sm text-muted-foreground">Comprehensive analytics and reporting capabilities</p>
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
                Ready to Revolutionize Your Financial Services?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join leading financial institutions leveraging AI to drive innovation and competitive advantage.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Start Your AI Journey
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">Schedule Consultation</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AIFinServ;