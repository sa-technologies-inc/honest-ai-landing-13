import { Helmet } from 'react-helmet-async';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Mic, MessageSquare, Phone, Headphones, Volume2, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const AIVoiceAgent = () => {
  return (
    <>
      <Helmet>
        <title>AI Voice Agent | Intelligent Conversational AI & Speech Technology | HonestAI</title>
        <meta name="description" content="Transform customer interactions with HonestAI's intelligent voice agents. Advanced speech recognition, natural language processing, and multi-language support with 98% accuracy and 24/7 availability." />
        <meta name="keywords" content="AI voice agent, conversational AI, speech recognition, natural language processing, voice assistant, speech technology, customer service automation" />
        <link rel="canonical" href="https://honestai.app/ai-voice-agent" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content="AI Voice Agent | Intelligent Conversational AI & Speech Technology | HonestAI" />
        <meta property="og:description" content="Transform customer interactions with HonestAI's intelligent voice agents. Advanced speech recognition, natural language processing, and multi-language support with 98% accuracy and 24/7 availability." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.app/ai-voice-agent" />
        <meta property="og:image" content="https://honestai.app/og-image.png" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Voice Agent | Intelligent Conversational AI & Speech Technology | HonestAI" />
        <meta name="twitter:description" content="Transform customer interactions with HonestAI's intelligent voice agents. Advanced speech recognition, natural language processing, and multi-language support with 98% accuracy and 24/7 availability." />
        <meta name="twitter:image" content="https://honestai.app/og-image.png" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": "AI Voice Agent",
            "description": "Intelligent conversational AI and speech technology for customer service automation",
            "provider": {
              "@type": "Organization",
              "name": "HonestAI",
              "url": "https://honestai.app"
            },
            "serviceType": "Artificial Intelligence",
            "areaServed": "Global",
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "AI Voice Solutions",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Speech Recognition"
                  }
                },
                {
                  "@type": "Offer", 
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Natural Language Processing"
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
                AI Voice Agent
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Transform customer interactions with intelligent voice agents that understand, respond, 
                and engage naturally across multiple languages and channels with human-like conversation quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Experience Voice AI
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg">
                  Listen to Demo
                </Button>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">98%</div>
                  <p className="text-sm text-muted-foreground">Speech Recognition Accuracy</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <p className="text-sm text-muted-foreground">Languages Supported</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <p className="text-sm text-muted-foreground">Always Available</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Voice AI Capabilities</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Cutting-edge speech technology for natural and intelligent conversations
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Mic className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Speech Recognition</h3>
                  <p className="text-muted-foreground mb-4">
                    Industry-leading speech-to-text accuracy with real-time processing and noise cancellation.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Multi-language support</li>
                    <li>• Accent adaptation</li>
                    <li>• Background noise filtering</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <MessageSquare className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Natural Language Understanding</h3>
                  <p className="text-muted-foreground mb-4">
                    Advanced NLP that comprehends context, intent, and emotion in natural conversation.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Intent recognition</li>
                    <li>• Sentiment analysis</li>
                    <li>• Context awareness</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Volume2 className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Voice Synthesis</h3>
                  <p className="text-muted-foreground mb-4">
                    Human-like voice generation with customizable personas and emotional expression.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Natural intonation</li>
                    <li>• Custom voice models</li>
                    <li>• Emotional expression</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Phone className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Call Management</h3>
                  <p className="text-muted-foreground mb-4">
                    Intelligent call routing, handling, and escalation with seamless human handoff.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Smart call routing</li>
                    <li>• Queue management</li>
                    <li>• Seamless transfers</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Headphones className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Multi-Channel Support</h3>
                  <p className="text-muted-foreground mb-4">
                    Consistent voice AI experience across phone, web, mobile, and smart devices.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Omnichannel integration</li>
                    <li>• Device compatibility</li>
                    <li>• Session continuity</li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <Users className="h-12 w-12 text-primary mb-4" />
                  <h3 className="text-xl font-semibold mb-3">Personalization</h3>
                  <p className="text-muted-foreground mb-4">
                    Adaptive learning that personalizes responses based on user preferences and history.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• User profiling</li>
                    <li>• Preference learning</li>
                    <li>• Conversation memory</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="py-16 bg-muted/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Industry Applications</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Versatile voice AI solutions across diverse industries and use cases
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Customer Service</h3>
                  <p className="text-muted-foreground mb-4">
                    Automate customer support with intelligent voice agents that handle inquiries 24/7.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Technical support automation</li>
                    <li>• Order status inquiries</li>
                    <li>• Account management</li>
                    <li>• Complaint resolution</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Sales & Marketing</h3>
                  <p className="text-muted-foreground mb-4">
                    Enhance sales processes with AI-powered voice assistants for lead qualification.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Lead qualification calls</li>
                    <li>• Product demonstrations</li>
                    <li>• Appointment scheduling</li>
                    <li>• Follow-up automation</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Healthcare</h3>
                  <p className="text-muted-foreground mb-4">
                    Improve patient care with voice-enabled appointment scheduling and health monitoring.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Appointment scheduling</li>
                    <li>• Medication reminders</li>
                    <li>• Symptom assessment</li>
                    <li>• Patient check-ins</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3">Financial Services</h3>
                  <p className="text-muted-foreground mb-4">
                    Secure voice banking and financial advisory services with intelligent authentication.
                  </p>
                  <ul className="text-sm text-muted-foreground space-y-2">
                    <li>• Account balance inquiries</li>
                    <li>• Transaction processing</li>
                    <li>• Investment guidance</li>
                    <li>• Fraud alerts</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Technology Features */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Advanced Technology Stack</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Built on cutting-edge AI and speech technology infrastructure
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="text-center">
                <CardContent className="p-6">
                  <Mic className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Neural Speech Models</h4>
                  <p className="text-sm text-muted-foreground">Deep learning models for accurate speech recognition</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <MessageSquare className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Transformer AI</h4>
                  <p className="text-sm text-muted-foreground">State-of-the-art language understanding and generation</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Volume2 className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Neural TTS</h4>
                  <p className="text-sm text-muted-foreground">Human-like text-to-speech synthesis</p>
                </CardContent>
              </Card>

              <Card className="text-center">
                <CardContent className="p-6">
                  <Phone className="h-8 w-8 text-primary mx-auto mb-3" />
                  <h4 className="font-semibold mb-2">Cloud Infrastructure</h4>
                  <p className="text-sm text-muted-foreground">Scalable and secure cloud-native architecture</p>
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
                Ready to Transform Your Voice Interactions?
              </h2>
              <p className="text-xl text-muted-foreground mb-8">
                Join leading companies using AI voice agents to enhance customer experience and operational efficiency.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="group">
                  Start Your AI Journey
                  <ChevronRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/contact">Try Voice Demo</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default AIVoiceAgent;