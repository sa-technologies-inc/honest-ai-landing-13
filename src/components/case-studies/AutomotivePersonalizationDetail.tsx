import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, Car, Settings, Cpu, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface AutomotivePersonalizationDetailProps {
  caseStudyId?: string;
}

const AutomotivePersonalizationDetail = ({ caseStudyId }: AutomotivePersonalizationDetailProps) => {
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
      setActiveStep(prev => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const caseStudy = {
    id: "automotive-personalization-ai",
    title: "Driving Personalization and Production Efficiency with Generative AI Agents",
    subtitle: "Modernizing luxury automotive customer experience and manufacturing with AI-powered personalization",
    client: "Iconic Luxury Automotive Manufacturer",
    industry: "Automotive",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=1200&q=80",
    overview: "An iconic luxury automotive manufacturer sought to extend its legacy of craftsmanship through digital transformation. Known for precision engineering and elite performance, the company set out to modernize both the customer experience and production workflows using generative AI. With increasing demand for hyperpersonalized experiences and greater operational agility, the company aimed to deliver intelligent digital touchpoints—from online car configurators to factory floor quality checks—powered by AI.",
    keyResults: [
      {
        text: "20% reduction in car configuration time",
        description: "Automated configuration accelerated customer decision-making process"
      },
      {
        text: "60% acceleration in vehicle simulation and design cycles",
        description: "AI-powered design reduced dependence on physical prototyping"
      },
      {
        text: "46% improvement in defect detection accuracy during quality inspection",
        description: "Computer vision agents enhanced manufacturing precision"
      },
      {
        text: "51% increase in personalized feature recommendations per customer session",
        description: "ML-driven configurator improved customer engagement and conversion"
      }
    ],
    technologies: [
      {
        name: "Product Personalization Engine",
        icon: Car,
        description: "LLM-driven configurator with millions of design combinations"
      },
      {
        name: "After-Sales AI Assistant",
        icon: MessageCircle,
        description: "Fine-tuned chat agents trained on internal manuals and support data"
      },
      {
        name: "AI Design & Prototyping",
        icon: Lightbulb,
        description: "Text-to-design agents for vehicle body generation and evaluation"
      },
      {
        name: "Computer Vision Quality Control",
        icon: Camera,
        description: "AI-powered defect detection in manufacturing processes"
      }
    ],
    metrics: [
      {
        label: "Configuration Time Reduction",
        value: "20%",
        icon: Clock
      },
      {
        label: "Design Cycle Acceleration",
        value: "60%",
        icon: Target
      },
      {
        label: "Defect Detection Improvement",
        value: "46%",
        icon: Shield
      },
      {
        label: "Personalization Increase",
        value: "51%",
        icon: Star
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Product Personalization",
      description: "LLM-driven configurator dynamically recommends features and trims, leveraging millions of design combinations.",
      icon: Car,
      color: "bg-blue-500"
    },
    {
      step: "02", 
      title: "After-Sales Assistance",
      description: "Fine-tuned chat agents trained on internal manuals resolve customer queries in real time.",
      icon: MessageCircle,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Design & Prototyping",
      description: "AI agents generate and evaluate vehicle designs from text prompts, reducing physical prototyping.",
      icon: Lightbulb,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Manufacturing Optimization",
      description: "Computer vision agents detect product defects using AI-powered quality inspection pipelines.",
      icon: Camera,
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
                  <span className="block">Driving Personalization and Production Efficiency</span>
                  <span className="block text-blue-400">with Generative AI Agents</span>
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
            The Challenge: Complex Configurations and Manual Processes
          </h2>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-lg text-blue-100 leading-relaxed">
              The organization identified several performance gaps across customer engagement and manufacturing: complex product configurations were time-consuming, vehicle simulation relied on manual iteration, customer support required significant human involvement, and quality inspection was resource-intensive and susceptible to human error.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Honest AI Solution: Integrated AI Agent Ecosystem
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We deployed a fully integrated system of custom generative AI agents tailored to enhance personalization, accelerate design cycles, automate after-sales support, and improve manufacturing precision.
            </p>
          </div>
          
          {/* Process Timeline */}
          <div className="relative">
            {/* Progress Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
            <div 
              className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-600 transition-all duration-1000" 
              style={{ height: `${((activeStep + 1) / 4) * 100}%` }}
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
              Quantifiable Results
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Following implementation, the AI agent ecosystem delivered measurable gains across key business areas.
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
            Ready to Transform Your Business with AI?
          </h2>
          <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            See how custom AI agents can drive efficiency and personalization in your industry.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                Start Your AI Journey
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

export default AutomotivePersonalizationDetail;