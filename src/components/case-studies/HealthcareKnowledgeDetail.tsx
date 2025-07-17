import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, Activity, Search, FileText, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface HealthcareKnowledgeDetailProps {
  caseStudyId?: string;
}

const HealthcareKnowledgeDetail = ({ caseStudyId }: HealthcareKnowledgeDetailProps) => {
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
      setActiveStep(prev => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const caseStudy = {
    id: "healthcare-knowledge-productivity",
    title: "Boosting Knowledge Access and Engineering Productivity with AI Agents",
    subtitle: "Improving operational efficiency for healthcare information networks with AI-powered knowledge access",
    client: "Major Healthcare Information Network",
    industry: "Healthcare Technology",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=1200&q=80",
    overview: "One of the largest healthcare information networks in the United States sought to improve operational efficiency across its engineering and support teams. With over 11 billion healthcare transactions processed annually, the company needed faster access to internal documentation and technical knowledge spread across multiple enterprise systems. As part of a broader cloud modernization and AI automation initiative, the organization looked to enhance information retrieval and accelerate developer productivity—without compromising compliance standards or data governance in a highly regulated healthcare environment.",
    keyResults: [
      {
        text: "75% improvement in code review efficiency",
        description: "AI-assisted code analysis accelerated development workflows"
      },
      {
        text: "63% reduction in time spent searching internal documentation",
        description: "Contextual knowledge search eliminated manual documentation hunting"
      },
      {
        text: "47% acceleration in decision-making for cross-functional projects",
        description: "Real-time access to regulatory and technical information"
      },
      {
        text: "39% decrease in dependency on senior SMEs for repeat information requests",
        description: "Self-service knowledge access reduced bottlenecks"
      }
    ],
    technologies: [
      {
        name: "Contextual Knowledge Search",
        icon: Search,
        description: "LLM-powered agent indexes documentation and code repositories for conversational access"
      },
      {
        name: "Developer AI Assistant",
        icon: Bot,
        description: "Code-aware agent supporting review, summarization, and standards enforcement"
      },
      {
        name: "HIPAA-Compliant Retrieval",
        icon: Shield,
        description: "Role-based AI interface ensuring authorized access to sensitive content"
      }
    ],
    metrics: [
      {
        label: "Code Review Efficiency",
        value: "75%",
        icon: Activity
      },
      {
        label: "Documentation Search Time",
        value: "63%",
        icon: Clock
      },
      {
        label: "Decision-Making Speed",
        value: "47%",
        icon: TrendingUp
      },
      {
        label: "SME Dependency Reduction",
        value: "39%",
        icon: Users
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Contextual Knowledge Search",
      description: "LLM-powered agent indexes unstructured documentation and code repositories to surface relevant answers via conversational prompts.",
      icon: Search,
      color: "bg-blue-500"
    },
    {
      step: "02", 
      title: "Developer AI Assistant",
      description: "Code-aware agent supports review, summarization, and standards enforcement for pull requests and commits.",
      icon: Bot,
      color: "bg-blue-500"
    },
    {
      step: "03",
      title: "Compliance-Safe Retrieval",
      description: "Secure, role-based AI interface ensures sensitive content is only surfaced to authorized users, maintaining HIPAA compliance.",
      icon: Shield,
      color: "bg-green-500"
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
                  <span className="block">Boosting Knowledge Access and Engineering Productivity</span>
                  <span className="block text-blue-400">with AI Agents</span>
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
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Project Overview
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                {caseStudy.overview}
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
            The Challenge: Dispersed Knowledge and Development Bottlenecks
          </h2>
           <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
             <p className="text-lg text-blue-100 leading-relaxed">
              The company's internal teams faced growing friction due to dispersed documentation across tools, inefficient search requiring manual reading, dependency on institutional knowledge, and bottlenecks in collaborative coding processes—resulting in reduced development velocity and delayed decision-making.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Honest AI Solution: Enterprise AI Knowledge Platform
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We implemented a suite of custom enterprise AI agents providing natural language access to technical, procedural, and regulatory information through a centralized AI interface.
            </p>
          </div>
          
          {/* Process Timeline */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
            <div 
              className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-600 transition-all duration-1000" 
              style={{ height: `${((activeStep + 1) / 3) * 100}%` }}
            ></div>
            
            <div className="space-y-8">
              {processSteps.map((step, index) => {
                const IconComponent = step.icon;
                const isActive = index <= activeStep;
                
                return (
                  <div key={index} className={`relative flex items-start gap-8 ${isActive ? 'animate-fade-in' : ''}`}>
                    {/* Step Indicator */}
                    <div className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${
                      isActive 
                        ? `${step.color} text-white shadow-lg scale-110` 
                        : 'bg-slate-300 text-slate-500'
                    }`}>
                      <IconComponent className="h-7 w-7" />
                    </div>
                    
                    {/* Content */}
                    <div className={`flex-1 pb-8 transition-all duration-500 ${
                      isActive ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-70'
                    }`}>
                      <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-sm font-bold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                            {step.step}
                          </span>
                          <h3 className="text-xl font-bold text-slate-800">{step.title}</h3>
                        </div>
                        <p className="text-slate-600 leading-relaxed">{step.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Operational Productivity Gains
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Within months of implementation, the AI agents delivered measurable improvements while meeting stringent healthcare compliance requirements.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudy.metrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                 <Card key={index} className="group text-center p-6 bg-white border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105">
                   <CardContent className="p-0">
                     <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                       <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-slate-800 mb-2">{metric.value}</div>
                    <div className="text-sm text-slate-600 font-medium">{metric.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#051836]">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Accelerate Your Team's Productivity?
          </h2>
          <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            See how custom AI agents can enhance knowledge access and engineering efficiency in your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                Transform Your Workflow
              </Button>
            </Link>
            <Link to="/case-studies">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10 px-8 py-4 text-lg">
                View More Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};

export default HealthcareKnowledgeDetail;