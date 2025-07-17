import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, BrainCircuit, Bot, FileText, Layers } from 'lucide-react';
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
    industry: "SaaS",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    overview: "A global leader in revenue enablement, this fast-scaling SaaS company supports Fortune 500 sales teams in ramping faster, engaging smarter, and winning more deals. Their platform combines coaching, training, conversation intelligence, content, and analytics to create a unified seller experience.",
    keyResults: [
      {
        text: "54% reduction in average sales meeting preparation time",
        description: "Dramatically improving sales rep productivity and efficiency"
      },
      {
        text: "62% improvement in content discovery speed for sellers",
        description: "Enabling faster access to relevant sales materials and resources"
      },
      {
        text: "47% acceleration in follow-up task execution",
        description: "Streamlining post-meeting workflows and action items"
      },
      {
        text: "39% increase in sales cycle consistency across reps",
        description: "Creating standardized, repeatable sales processes"
      },
      {
        text: "71% faster creation of product requirement documents",
        description: "Accelerating internal productivity for product and engineering teams"
      }
    ],
    technologies: [
      {
        name: "Conversation-Aware Copilots",
        icon: BrainCircuit,
        description: "AI trained on product data, call transcripts, and sales methodologies"
      },
      {
        name: "Follow-up Automation",
        icon: Bot,
        description: "Automated generation of action items, emails, and call summaries"
      },
      {
        name: "Content Discovery AI",
        icon: Lightbulb,
        description: "Persona-based objection mapping to curated materials"
      },
      {
        name: "Permission Controls",
        icon: Shield,
        description: "Secure handling of client and sales data with robust access controls"
      }
    ],
    metrics: [
      {
        label: "Prep Time Saved",
        value: "54%",
        icon: Clock
      },
      {
        label: "Content Discovery",
        value: "62%",
        icon: Target
      },
      {
        label: "Follow-up Speed",
        value: "47%",
        icon: TrendingUp
      },
      {
        label: "Cycle Consistency",
        value: "39%",
        icon: Star
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Conversation-Aware Copilots",
      description: "Trained on product data, call transcripts, and sales methodologies to provide real-time deal advice.",
      icon: BrainCircuit,
      color: "bg-blue-500"
    },
    {
      step: "02",
      title: "Follow-up Automation Agents",
      description: "Generate action items, email drafts, and call summaries to streamline post-meeting execution.",
      icon: Bot,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Sales Content Discovery",
      description: "Map persona-based objections to curated materials in seconds.",
      icon: Lightbulb,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Internal Productivity Agents",
      description: "Used by product and engineering teams to accelerate documentation and feature planning.",
      icon: FileText,
      color: "bg-blue-600"
    },
    {
      step: "05",
      title: "Permission Controls",
      description: "Robust security framework enabling secure handling of client and sales data across teams.",
      icon: Shield,
      color: "bg-green-500"
    },
    {
      step: "06",
      title: "Performance Analytics",
      description: "Continuous monitoring and optimization of AI agent performance across sales workflows.",
      icon: BarChart3,
      color: "bg-orange-500"
    }
  ];

  const handleShare = async (platform: string) => {
    const url = window.location.href;
    const title = caseStudy.title;
    const text = caseStudy.subtitle;

    switch (platform) {
      case 'email':
        window.location.href = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`;
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(`${title}\n${text}\n${url}`)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(`${title} - ${text}`)}`, '_blank');
        break;
      case 'linkedin':
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'copy':
        try {
          await navigator.clipboard.writeText(url);
          toast({
            title: "Link copied!",
            description: "The case study link has been copied to your clipboard."
          });
        } catch (err) {
          console.error('Failed to copy link:', err);
          toast({
            title: "Copy failed",
            description: "Unable to copy link to clipboard.",
            variant: "destructive"
          });
        }
        break;
    }
    setShowShareMenu(false);
  };

  return (
    <article className="min-h-screen bg-white relative">
      {/* Reading Progress Bar */}
      <div 
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 z-50 transition-all duration-300" 
        style={{ width: `${readingProgress}%` }} 
      />

      {/* Hero Section */}
      <section className="relative min-h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center" 
            style={{ backgroundImage: `url('${caseStudy.image}')` }} 
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-950/90 via-blue-900/95 to-blue-950/90"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-6 pt-24 pb-12 min-h-[70vh] flex items-center">
          <div className="w-full space-y-8">
            
            {/* Navigation & Actions */}
            <div className={`flex justify-between items-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              <Link to="/case-studies">
                <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Case Studies
                </Button>
              </Link>
              
              <div className="relative">
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={() => setShowShareMenu(!showShareMenu)}
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
                >
                  <Share2 className="h-4 w-4" />
                </Button>
                
                {showShareMenu && (
                  <div className="absolute right-0 top-12 bg-white rounded-lg shadow-lg border border-gray-200 p-2 z-20 min-w-[200px]">
                    <button onClick={() => handleShare('email')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                      <Mail className="h-4 w-4" />
                      Share via Email
                    </button>
                    <button onClick={() => handleShare('whatsapp')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded text-left">
                      <MessageCircle className="h-4 w-4" />
                      Share on WhatsApp
                    </button>
                    <button onClick={() => handleShare('facebook')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                      <Facebook className="h-4 w-4" />
                      Share on Facebook
                    </button>
                    <button onClick={() => handleShare('twitter')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                      <Twitter className="h-4 w-4" />
                      Share on Twitter
                    </button>
                    <button onClick={() => handleShare('linkedin')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                      <Linkedin className="h-4 w-4" />
                      Share on LinkedIn
                    </button>
                    <button onClick={() => handleShare('copy')} className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded">
                      <Copy className="h-4 w-4" />
                      Copy Link
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            {/* Meta Info */}
            <div className={`flex flex-wrap gap-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30 hover:bg-blue-500/30 transition-colors cursor-pointer">
                <Building2 className="h-3 w-3 mr-1" />
                {caseStudy.industry}
              </Badge>
            </div>
            
            {/* Hero Title */}
            <div className={`space-y-6 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight max-w-5xl">
                  Transforming Sales Enablement <span className="text-blue-400">with Generative AI Agents</span>
                </h1>
                <p className="text-xl md:text-2xl text-blue-200 font-medium max-w-3xl leading-relaxed">
                  {caseStudy.subtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Project Overview
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {caseStudy.overview}
              </p>
              <p className="text-lg text-slate-600 leading-relaxed">
                To take sales readiness to the next level, the company developed a suite of generative AI agents to accelerate pre-meeting preparation, personalize engagement strategies, and optimize seller follow-through—all while maintaining strong data privacy and compliance controls.
              </p>
              
              {/* Key Results */}
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-slate-800">Key Achievements</h3>
                <div className="grid gap-4">
                  {caseStudy.keyResults.map((result, index) => (
                    <Card key={index} className="group border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-[1.02] bg-gradient-to-r from-white to-blue-50/30">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                            <CheckCircle className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-lg font-semibold text-slate-800 mb-2">{result.text}</h4>
                            <p className="text-sm text-slate-600">{result.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Technologies */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-800 mb-6">Technologies Used</h3>
              <div className="space-y-4">
                {caseStudy.technologies.map((tech, index) => {
                  const IconComponent = tech.icon;
                  return (
                    <div key={index} className="group p-5 bg-gradient-to-br from-blue-50 to-blue-100/70 rounded-xl border border-blue-200 hover:from-blue-100 hover:to-blue-200/70 hover:shadow-md transition-all duration-300 cursor-pointer transform hover:scale-[1.02]">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                          <IconComponent className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-blue-900 mb-1">{tech.name}</h4>
                          <p className="text-sm text-blue-700">{tech.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Challenge Section */}
      <section className="py-16 bg-[#051836]">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
            The Challenge: Sales Efficiency and Personalization
          </h2>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-lg text-blue-100 leading-relaxed">
              With vast product portfolios, rapidly changing buyer preferences, and distributed sales teams, sellers faced several challenges: Excessive time spent preparing for sales calls and reviewing past interactions. Limited ability to personalize engagement based on deal stage, persona, or objection history. Inconsistent execution of follow-ups and sales strategies across reps. Fragmented access to content and call insights slowed decision-making. The company needed AI agents that could function as real-time sales copilots—delivering contextual support, reducing prep time, and enabling reps to focus on closing deals.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Solution: AI-Powered Sales Intelligence
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We helped deploy and scale custom generative AI agents across the company's sales platform, including conversation-aware copilots trained on product data, call transcripts, and sales methodologies to provide real-time deal advice.
            </p>
          </div>
          
          {/* Process Timeline */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
            <div 
              className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-600 transition-all duration-1000" 
              style={{ height: `${((activeStep + 1) / processSteps.length) * 100}%` }}
            ></div>
            
            <div className="space-y-8">
              {processSteps.map((step, index) => {
                const IconComponent = step.icon;
                const isActive = index <= activeStep;
                
                return (
                  <div key={index} className="relative flex items-start">
                    {/* Step Circle */}
                    <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? 'bg-blue-500 text-white shadow-lg transform scale-110' 
                        : 'bg-white border-2 border-slate-200 text-slate-400'
                    }`}>
                      <span className="font-bold text-sm">{step.step}</span>
                    </div>
                    
                    {/* Step Content */}
                    <div className={`ml-8 transition-all duration-500 ${
                      isActive ? 'opacity-100 transform translate-x-0' : 'opacity-70 transform translate-x-4'
                    }`}>
                      <Card className={`p-6 ${isActive ? 'border-blue-200 bg-blue-50/50' : 'border-slate-200'}`}>
                        <CardContent className="p-0">
                          <div className="flex items-start gap-4">
                            <div className={`flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center ${step.color}`}>
                              <IconComponent className="h-6 w-6 text-white" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-xl font-semibold text-slate-800 mb-3">{step.title}</h3>
                              <p className="text-slate-600 leading-relaxed">{step.description}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="py-16 bg-[#051836]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Measurable Results
            </h2>
            <p className="text-lg text-blue-200 leading-relaxed">
              The generative AI agent ecosystem delivered significant improvements across multiple sales workflows
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudy.metrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <Card key={index} className="bg-white/10 border-white/20 backdrop-blur-sm p-6 text-center hover:bg-white/20 transition-colors cursor-pointer">
                  <CardContent className="p-0">
                    <div className="space-y-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-white mb-1">{metric.value}</div>
                        <div className="text-sm text-blue-200">{metric.label}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Sales Enablement?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover how AI agents can accelerate your sales processes and improve team productivity
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              <MessageCircle className="h-5 w-5 mr-2" />
              Schedule Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Download className="h-5 w-5 mr-2" />
              Download Case Study
            </Button>
          </div>
        </div>
      </section>
    </article>
  );
};

export default SalesEnablementDetail;