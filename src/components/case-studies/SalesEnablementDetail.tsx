import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, Briefcase, BrainCircuit, Bot, UserCheck, Calendar, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface SalesEnablementDetailProps {
  caseStudyId?: string;
}

const SalesEnablementDetail = ({ caseStudyId }: SalesEnablementDetailProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);

    // Reading progress indicator
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-advance process steps
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 6);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const caseStudy = {
    id: "sales-enablement-ai",
    title: "Transforming Sales Enablement with Generative AI Agents",
    subtitle: "Empowering Revenue Teams with AI-Powered Sales Intelligence",
    client: "Global Revenue Enablement Platform",
    industry: "SaaS / Sales Technology",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    overview: "A global leader in revenue enablement, this fast-scaling SaaS company supports Fortune 500 sales teams in ramping faster, engaging smarter, and winning more deals. Their platform combines coaching, training, conversation intelligence, content, and analytics to create a unified seller experience.",
    challenge: "With vast product portfolios, rapidly changing buyer preferences, and distributed sales teams, sellers faced several challenges: excessive time spent preparing for sales calls and reviewing past interactions, limited ability to personalize engagement based on deal stage, persona, or objection history, and inconsistent execution of follow-ups and sales strategies across reps.",
    solution: "We helped deploy and scale custom generative AI agents across the company's sales platform, including conversation-aware copilots trained on product data, call transcripts, and sales methodologies to provide real-time deal advice.",
    results: [
      { metric: "54%", description: "reduction in average sales meeting preparation time" },
      { metric: "62%", description: "improvement in content discovery speed for sellers" },
      { metric: "47%", description: "acceleration in follow-up task execution" },
      { metric: "39%", description: "increase in sales cycle consistency across reps" },
      { metric: "71%", description: "faster creation of product requirement documents for internal teams" }
    ]
  };

  const processSteps = [
    {
      icon: <Briefcase className="w-8 h-8 text-primary" />,
      title: "Sales Context Analysis",
      description: "AI agents analyze product portfolios, buyer personas, and deal history to provide contextual insights.",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      icon: <BrainCircuit className="w-8 h-8 text-primary" />,
      title: "Conversation Intelligence",
      description: "Real-time copilots trained on call transcripts and sales methodologies provide instant deal advice.",
      bgColor: "bg-purple-50 dark:bg-purple-950/20"
    },
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "Follow-up Automation",
      description: "Automated agents generate action items, email drafts, and call summaries for streamlined execution.",
      bgColor: "bg-green-50 dark:bg-green-950/20"
    },
    {
      icon: <UserCheck className="w-8 h-8 text-primary" />,
      title: "Content Discovery",
      description: "AI maps persona-based objections to curated materials in seconds for faster content access.",
      bgColor: "bg-orange-50 dark:bg-orange-950/20"
    },
    {
      icon: <Calendar className="w-8 h-8 text-primary" />,
      title: "Meeting Preparation",
      description: "Automated preparation workflows reduce time spent reviewing interactions and planning calls.",
      bgColor: "bg-indigo-50 dark:bg-indigo-950/20"
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "Documentation Acceleration",
      description: "Internal productivity agents accelerate documentation and feature planning for product teams.",
      bgColor: "bg-pink-50 dark:bg-pink-950/20"
    }
  ];

  const challenges = [
    {
      icon: <Clock className="w-6 h-6 text-red-500" />,
      title: "Time-Intensive Preparation",
      description: "Excessive time spent preparing for sales calls and reviewing past interactions"
    },
    {
      icon: <Target className="w-6 h-6 text-red-500" />,
      title: "Limited Personalization",
      description: "Unable to personalize engagement based on deal stage, persona, or objection history"
    },
    {
      icon: <Users className="w-6 h-6 text-red-500" />,
      title: "Inconsistent Execution",
      description: "Inconsistent follow-up and sales strategy execution across representatives"
    },
    {
      icon: <Database className="w-6 h-6 text-red-500" />,
      title: "Fragmented Access",
      description: "Fragmented access to content and call insights slowing decision-making"
    }
  ];

  const solutions = [
    {
      icon: <BrainCircuit className="w-6 h-6 text-primary" />,
      title: "Conversation-Aware Copilots",
      description: "Trained on product data, call transcripts, and sales methodologies for real-time deal advice"
    },
    {
      icon: <Bot className="w-6 h-6 text-primary" />,
      title: "Follow-up Automation Agents",
      description: "Generate action items, email drafts, and call summaries to streamline post-meeting execution"
    },
    {
      icon: <Lightbulb className="w-6 h-6 text-primary" />,
      title: "Content Discovery Agents",
      description: "Map persona-based objections to curated materials in seconds"
    },
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: "Internal Productivity Agents",
      description: "Accelerate documentation and feature planning for product and engineering teams"
    }
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8 text-green-500" />,
      title: "Faster Deal Progression",
      description: "Significant reduction in sales cycle times through AI-powered preparation and follow-up",
      impact: "39% increase in consistency"
    },
    {
      icon: <Users className="w-8 h-8 text-blue-500" />,
      title: "Enhanced Engagement",
      description: "Stronger prospect engagement through personalized, context-aware interactions",
      impact: "62% improvement in content discovery"
    },
    {
      icon: <Cog className="w-8 h-8 text-purple-500" />,
      title: "Improved Internal Agility",
      description: "Accelerated product development and documentation processes",
      impact: "71% faster document creation"
    },
    {
      icon: <Shield className="w-8 h-8 text-indigo-500" />,
      title: "Secure Data Handling",
      description: "Robust permission controls ensuring secure handling of client and sales data",
      impact: "Enterprise-grade security"
    }
  ];

  const handleShare = (platform: string) => {
    const url = window.location.href;
    const title = caseStudy.title;
    
    let shareUrl = '';
    switch (platform) {
      case 'twitter':
        shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
        break;
      case 'linkedin':
        shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
        break;
      case 'facebook':
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        break;
      case 'copy':
        navigator.clipboard.writeText(url);
        toast({
          title: "Link copied!",
          description: "The case study link has been copied to your clipboard.",
        });
        setShowShareMenu(false);
        return;
    }
    
    if (shareUrl) {
      window.open(shareUrl, '_blank', 'width=600,height=400');
      setShowShareMenu(false);
    }
  };

  return (
    <article className="min-h-screen bg-background">
      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-muted z-50">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      {/* Hero Section */}
      <section className="relative pt-24 pb-12 bg-gradient-to-br from-primary/5 via-primary/10 to-secondary/5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23000%22%20fill-opacity%3D%220.02%22%3E%3Ccircle%20cx%3D%227%22%20cy%3D%227%22%20r%3D%221%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-pulse" />
        
        <div className="container mx-auto px-4 relative">
          <div className={`transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            {/* Back to Case Studies Button */}
            <Link to="/case-studies" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group">
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>Back to Case Studies</span>
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <Badge variant="secondary" className="px-3 py-1">
                    <Building2 className="w-4 h-4 mr-2" />
                    {caseStudy.industry}
                  </Badge>
                  <Badge variant="outline" className="px-3 py-1">
                    <Clock className="w-4 h-4 mr-2" />
                    12 min read
                  </Badge>
                </div>

                <h1 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  {caseStudy.title}
                </h1>
                
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  {caseStudy.subtitle}
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Building2 className="w-4 h-4" />
                    <span>{caseStudy.client}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4">
                  <div className="relative">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      onClick={() => setShowShareMenu(!showShareMenu)}
                      className="gap-2"
                    >
                      <Share2 className="w-4 h-4" />
                      Share Case Study
                    </Button>
                    
                    {showShareMenu && (
                      <div className="absolute top-full mt-2 left-0 bg-background border rounded-lg shadow-lg p-2 z-10 min-w-[200px]">
                        <button 
                          onClick={() => handleShare('linkedin')}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted rounded transition-colors"
                        >
                          <Linkedin className="w-4 h-4" />
                          LinkedIn
                        </button>
                        <button 
                          onClick={() => handleShare('twitter')}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted rounded transition-colors"
                        >
                          <Twitter className="w-4 h-4" />
                          Twitter
                        </button>
                        <button 
                          onClick={() => handleShare('facebook')}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted rounded transition-colors"
                        >
                          <Facebook className="w-4 h-4" />
                          Facebook
                        </button>
                        <button 
                          onClick={() => handleShare('copy')}
                          className="flex items-center gap-2 w-full px-3 py-2 text-sm hover:bg-muted rounded transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                          Copy Link
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src={caseStudy.image} 
                    alt={caseStudy.title}
                    className="w-full h-[400px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Measurable Impact</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The AI agent ecosystem delivered significant improvements across multiple sales workflows
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudy.results.map((result, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="text-4xl font-bold text-primary mb-2">{result.metric}</div>
                  <p className="text-muted-foreground">{result.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Background Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Background</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-muted-foreground mb-6">
                {caseStudy.overview}
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                To take sales readiness to the next level, the company developed a suite of generative AI agents to accelerate pre-meeting preparation, personalize engagement strategies, and optimize seller follow-through—all while maintaining strong data privacy and compliance controls.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Challenge</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-12">
              {caseStudy.challenge}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {challenges.map((challenge, index) => (
                <Card key={index} className="p-6">
                  <CardContent className="p-0">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        {challenge.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{challenge.title}</h3>
                        <p className="text-muted-foreground text-sm">{challenge.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Solution</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-12">
              {caseStudy.solution}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {solutions.map((solution, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        {solution.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{solution.title}</h3>
                        <p className="text-muted-foreground text-sm">{solution.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">AI Agent Implementation Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive approach to deploying sales-focused AI agents across the platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {processSteps.map((step, index) => (
              <Card 
                key={index} 
                className={`p-6 transition-all duration-300 hover:shadow-lg ${
                  activeStep === index ? 'ring-2 ring-primary shadow-lg' : ''
                }`}
              >
                <CardContent className="p-0">
                  <div className={`w-16 h-16 rounded-full ${step.bgColor} flex items-center justify-center mb-4`}>
                    {step.icon}
                  </div>
                  <h3 className="font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-center">Key Benefits</h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        {benefit.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold mb-2">{benefit.title}</h3>
                        <p className="text-muted-foreground text-sm mb-3">{benefit.description}</p>
                        <Badge variant="secondary" className="text-xs">
                          {benefit.impact}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Results</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-lg leading-relaxed text-muted-foreground">
                The generative AI agent ecosystem delivered measurable improvements across multiple sales workflows. These results translated into faster deal progression, stronger engagement with prospects, and improved internal agility—making AI a core driver of sales and product velocity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Sales Enablement?</h2>
          <p className="text-xl mb-8 opacity-90">
            Discover how AI agents can accelerate your sales processes and improve team productivity.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" className="gap-2">
              <MessageCircle className="w-5 h-5" />
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent border-white text-white hover:bg-white hover:text-primary">
              <Download className="w-5 h-5" />
              Download Case Study
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
};

export default SalesEnablementDetail;