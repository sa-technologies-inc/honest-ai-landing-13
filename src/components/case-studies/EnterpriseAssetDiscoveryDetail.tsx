import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, Search, Eye, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface EnterpriseAssetDiscoveryDetailProps {
  caseStudyId?: string;
}

const EnterpriseAssetDiscoveryDetail = ({ caseStudyId }: EnterpriseAssetDiscoveryDetailProps) => {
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
    id: "enterprise-asset-discovery",
    title: "Revolutionizing Enterprise Asset Discovery with Custom AI Agents",
    subtitle: "Transforming Content Discovery with Multimodal AI",
    client: "Global Marketing Services Provider",
    industry: "Marketing",
    image: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=1200&q=80",
    overview: "A leading global marketing services provider, managing an extensive digital asset library across multiple business units, was grappling with the complexities of scale. With over 100 million assets—including campaign visuals, product photography, and brand templates—teams often faced bottlenecks in locating the right content at the right time.",
    keyResults: [
      {
        text: "Search duration reduced by 72 percent",
        description: "Dramatically improving user productivity across creative teams"
      },
      {
        text: "Search depth expanded by 48 percent",
        description: "Users receiving richer, more relevant result sets"
      },
      {
        text: "Asset reuse improved by 35 percent",
        description: "Reducing duplication and accelerating campaign timelines"
      },
      {
        text: "Enhanced user satisfaction with intuitive discovery",
        description: "Non-technical users could discover content with zero training"
      }
    ],
    technologies: [
      {
        name: "Multimodal AI",
        icon: Eye,
        description: "Converting text and image samples into high-dimensional vectors"
      },
      {
        name: "Conversational Interface",
        icon: MessageCircle,
        description: "Natural language descriptions for asset discovery"
      },
      {
        name: "Contextual Reranking",
        icon: Target,
        description: "Intelligent relevance scoring based on brand guidelines"
      },
      {
        name: "Scalable API Infrastructure",
        icon: Database,
        description: "Fast queries across tens of millions of assets"
      }
    ],
    metrics: [
      {
        label: "Search Speed",
        value: "72%",
        icon: Clock
      },
      {
        label: "Result Relevance",
        value: "48%",
        icon: Target
      },
      {
        label: "Asset Reuse",
        value: "35%",
        icon: TrendingUp
      },
      {
        label: "User Satisfaction",
        value: "95%",
        icon: Star
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Multimodal Embedding Framework",
      description: "Converts both textual prompts and image samples into high-dimensional vectors for similarity-based search.",
      icon: Layers,
      color: "bg-blue-500"
    },
    {
      step: "02",
      title: "Conversational Interface Development",
      description: "Allows users to describe what they need in plain English, such as 'Show me product shots with pastel backgrounds for spring campaign.'",
      icon: MessageCircle,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Contextual Reranking Engine",
      description: "Ensures the most relevant results are surfaced, factoring in historical preferences and brand guidelines.",
      icon: Target,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Scalable API Infrastructure",
      description: "Built to support fast queries across tens of millions of assets in real time.",
      icon: Database,
      color: "bg-blue-600"
    },
    {
      step: "05",
      title: "Custom Fine-tuning",
      description: "Fine-tuned embeddings and relevance algorithms using anonymized client data and behavioral signals.",
      icon: Cog,
      color: "bg-green-500"
    },
    {
      step: "06",
      title: "Continuous Learning",
      description: "AI agent actively learns from interactions to continually enhance relevance and speed.",
      icon: TrendingUp,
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
        
        <div className="relative z-10 container mx-auto px-6 py-12 min-h-[70vh] flex items-center">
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
                  <span className="block">Revolutionizing Enterprise Asset Discovery</span>
                  <span className="block text-blue-400">with Custom AI Agents</span>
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
                Manual tagging, inconsistent metadata, and siloed storage systems made it difficult for creative, marketing, and compliance teams to operate efficiently. The organization set out to modernize how users discover and leverage their content—without requiring deep technical knowledge or rigid search filters.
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
            The Challenge: Scale and Discoverability
          </h2>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-lg text-blue-100 leading-relaxed">
              Despite having a digital asset management (DAM) platform in place, the client encountered growing challenges as content volume and velocity increased: Time-to-discovery was slow, with users spending excessive time navigating folders and outdated tags. Limited search intelligence, which couldn't account for visual similarity or natural language descriptions. Inconsistent asset usage, leading to duplication, delayed go-lives, and reduced ROI on content production.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Our Solution: Multimodal AI Agent
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We deployed a custom-built multimodal AI agent, tailored to the client's unique content structure, taxonomy, and user workflows. Designed to plug directly into their existing DAM, the agent introduced a transformative layer of intelligence.
            </p>
          </div>
          
          {/* Process Timeline */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
            <div 
              className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-600 transition-all duration-1000" 
              style={{ height: `${((activeStep + 1) / 6) * 100}%` }}
            ></div>
            
            <div className="space-y-8">
              {processSteps.map((step, index) => {
                const IconComponent = step.icon;
                const isActive = index === activeStep;
                const isCompleted = index < activeStep;
                
                return (
                  <div 
                    key={index} 
                    className={`relative flex items-start gap-6 p-6 rounded-xl transition-all duration-500 cursor-pointer ${
                      isActive 
                        ? 'bg-gradient-to-r from-blue-50 to-blue-100 border-2 border-blue-300 shadow-lg transform scale-105' 
                        : isCompleted 
                        ? 'bg-slate-50 border border-slate-200' 
                        : 'bg-white border border-slate-100 hover:bg-slate-50'
                    }`}
                    onClick={() => setActiveStep(index)}
                  >
                    {/* Step Indicator */}
                    <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive ? step.color : isCompleted ? 'bg-blue-500' : 'bg-slate-300'
                    }`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-4 mb-2">
                        <span className={`text-sm font-bold px-3 py-1 rounded-full ${
                          isActive ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {step.step}
                        </span>
                        <h3 className={`text-xl font-bold ${isActive ? 'text-blue-900' : 'text-slate-800'}`}>
                          {step.title}
                        </h3>
                      </div>
                      <p className={`text-sm leading-relaxed ${isActive ? 'text-blue-700' : 'text-slate-600'}`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Results & Impact */}
      <section className="py-16 bg-gradient-to-b from-blue-950 to-blue-900 text-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Results & Impact
            </h2>
            <p className="text-xl text-blue-200 max-w-4xl mx-auto leading-relaxed">
              Within weeks of implementation across select geographies and business units, the impact was measurable and significant.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {caseStudy.metrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <Card key={index} className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
                    <div className="text-blue-200 font-medium">{metric.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-blue-200 leading-relaxed max-w-4xl mx-auto">
              The AI agent is now being extended across more teams and is actively learning from interactions to continually enhance relevance and speed.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            Ready to Transform Your Asset Discovery?
          </h2>
          <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto">
            Discover how custom AI agents can revolutionize your digital asset management and content discovery workflows.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105">
              Start Your AI Journey
            </Button>
          </Link>
        </div>
      </section>
    </article>
  );
};

export default EnterpriseAssetDiscoveryDetail;