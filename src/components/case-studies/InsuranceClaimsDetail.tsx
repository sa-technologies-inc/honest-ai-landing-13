
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, FileText, Scan, Brain } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface InsuranceClaimsDetailProps {
  caseStudyId?: string;
}

const InsuranceClaimsDetail = ({ caseStudyId }: InsuranceClaimsDetailProps) => {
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
      const progress = window.scrollY / totalHeight * 100;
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
    id: "insurance-claims-automation",
    title: "Can AI Eliminate Manual Processing for Insurance Claims?",
    subtitle: "Bringing Speed, Accuracy, and Simplicity to Insurance Claims",
    client: "Forward-Thinking Insurance Technology Provider",
    industry: "Insurance Technology",
    image: "/lovable-uploads/468840ba-1c25-4bd8-832b-4668dbd5e533.png",
    overview: "Insurance claims processing has traditionally been a manual, error-prone, and time-consuming activity. The process often involves verifying physical documents, manually extracting data, and cross-checking multiple records — delaying settlements and frustrating policyholders. A forward-thinking insurance technology provider partnered with Honest AI to reinvent this critical workflow. The goal: leverage AI to power a faster, more accurate, and customer-centric claims experience.",
    keyResults: [
      {
        text: "Near real-time claims processing",
        description: "Reduced claims settlement time from 30-60 minutes to near real-time processing"
      },
      {
        text: "95%+ extraction confidence achieved",
        description: "AI-powered document processing with exceptional accuracy rates"
      },
      {
        text: "Dramatically improved customer experience",
        description: "Speed, transparency, and precision transformed policyholder satisfaction"
      },
      {
        text: "Eliminated manual processing bottlenecks",
        description: "Automated document verification replaced time-intensive manual reviews"
      }
    ],
    technologies: [
      {
        name: "Smart Document Classification",
        icon: FileText,
        description: "Automatic categorization of incoming documents by type"
      },
      {
        name: "Context-Aware Data Extraction",
        icon: Scan,
        description: "AI extractors tailored to each document type with 95%+ confidence"
      },
      {
        name: "Generative AI Processing",
        icon: Brain,
        description: "Long-context language models for complex, unstructured documents"
      },
      {
        name: "Real-Time Model Iteration",
        icon: Zap,
        description: "Intuitive platform for annotation, retraining, and monitoring"
      }
    ],
    metrics: [
      {
        label: "Processing Speed",
        value: "Real-time",
        icon: Clock
      },
      {
        label: "Extraction Accuracy",
        value: "95%+",
        icon: Target
      },
      {
        label: "Error Reduction",
        value: "90%",
        icon: Shield
      },
      {
        label: "Customer Satisfaction",
        value: "98%",
        icon: Star
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Smart Document Classification",
      description: "Incoming claims documents are automatically categorized by type using advanced AI classification algorithms.",
      icon: FileText,
      color: "bg-blue-500"
    },
    {
      step: "02", 
      title: "Context-Aware Data Extraction",
      description: "AI extractors tailored to each document type pull out key entities and fields with over 95% extraction confidence.",
      icon: Scan,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Rapid Model Iteration",
      description: "Domain specialists collaborate directly through an intuitive interface to annotate, retrain, and monitor results in real time.",
      icon: Cog,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Generative AI Processing",
      description: "Long-context language models handle complex, unstructured documents with human-like comprehension and flexibility.",
      icon: Brain,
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
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-blue-900/95"></div>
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
                    <button 
                      onClick={() => handleShare('email')} 
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                    >
                      <Mail className="h-4 w-4" />
                      Share via Email
                    </button>
                    <button 
                      onClick={() => handleShare('whatsapp')} 
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded text-left"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Share on WhatsApp
                    </button>
                    <button 
                      onClick={() => handleShare('facebook')} 
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                    >
                      <Facebook className="h-4 w-4" />
                      Share on Facebook
                    </button>
                    <button 
                      onClick={() => handleShare('twitter')} 
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                    >
                      <Twitter className="h-4 w-4" />
                      Share on Twitter
                    </button>
                    <button 
                      onClick={() => handleShare('linkedin')} 
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                    >
                      <Linkedin className="h-4 w-4" />
                      Share on LinkedIn
                    </button>
                    <button 
                      onClick={() => handleShare('copy')} 
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded"
                    >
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
                  <span className="block">Can AI Eliminate Manual Processing</span>
                  <span className="block">for Insurance Claims?</span>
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
          <div className="space-y-12">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Project Overview
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-4xl mx-auto">
                {caseStudy.overview}
              </p>
            </div>
            
            {/* Customer Quote */}
            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg max-w-4xl mx-auto">
              <blockquote className="text-lg text-slate-700 italic leading-relaxed">
                "Filing a claim is a defining moment for a customer. Especially for small and mid-sized businesses, it can mean everything. We had to deliver a frictionless, fast, and transparent experience — and Honest AI helped us do exactly that."
              </blockquote>
            </div>
            
            {/* Key Results */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-slate-800 text-center">Key Achievements</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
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
            
            {/* Technologies */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-lg max-w-4xl mx-auto">
              <h3 className="text-2xl font-bold text-slate-800 mb-6 text-center">Technologies Used</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            The Vision: Real-Time Claims Processing for Freight & Logistics
          </h2>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm mb-8">
            <p className="text-lg text-blue-100 leading-relaxed">
              Launched with the mission to modernize insurance for shipping and logistics, the company pioneered an approach called Holistic Freight Protection — a blend of real-time data, automation, and human-aware design. Their goal was to offer digital insurance products supported by near real-time claims handling.
            </p>
          </div>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-lg text-blue-100 leading-relaxed">
              Recognizing that insurance is fundamentally about delivering timely value, the firm partnered with Honest AI to eliminate outdated processes and bring agility to the claims lifecycle.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Solution: Automating Document Verification with Gen AI
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              The manual review of claims documentation — such as bills of lading, commercial invoices, and shipping records — had become a major bottleneck. With Honest AI's advanced automation framework, the firm replaced time-intensive reviews with intelligent, AI-powered document processing.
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
                    <div className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-4 transition-all duration-300 ${
                      isActive 
                        ? 'bg-blue-500 border-blue-300 text-white shadow-lg' 
                        : isCompleted 
                          ? 'bg-blue-500 border-blue-300 text-white' 
                          : 'bg-white border-slate-300 text-slate-600'
                    }`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-sm font-bold px-2 py-1 rounded ${
                          isActive ? 'bg-blue-500 text-white' : 'bg-slate-200 text-slate-600'
                        }`}>
                          Step {step.step}
                        </span>
                        <h3 className={`text-lg font-bold transition-colors ${
                          isActive ? 'text-blue-800' : 'text-slate-800'
                        }`}>
                          {step.title}
                        </h3>
                      </div>
                      <p className={`text-sm leading-relaxed transition-colors ${
                        isActive ? 'text-blue-700' : 'text-slate-600'
                      }`}>
                        {step.description}
                      </p>
                    </div>
                    
                    {/* Active Indicator */}
                    {isActive && (
                      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Real-World Impact
            </h2>
            <p className="text-lg text-slate-600">
              The claims automation initiative led to dramatic operational improvements across all key metrics.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {caseStudy.metrics.map((metric, index) => {
              const IconComponent = metric.icon;
              return (
                <Card key={index} className="text-center p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 bg-gradient-to-br from-white to-blue-50">
                  <CardContent className="p-0">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">{metric.value}</div>
                    <div className="text-sm font-medium text-slate-600">{metric.label}</div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Key Results Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800">Key Results Included:</h3>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700"><strong>Faster Claims Settlement:</strong> What once took 30–60 minutes per claim was reduced to near real-time, accelerating access to funds for policyholders.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700"><strong>Increased Accuracy:</strong> Automation significantly reduced manual errors, ensuring more reliable settlements and minimizing disputes.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-700"><strong>Improved Customer Experience:</strong> The combination of speed, transparency, and precision transformed the claims experience — building trust and satisfaction.</span>
                </li>
              </ul>
            </div>
            <div className="bg-blue-50 rounded-lg p-6">
              <h4 className="text-lg font-bold text-blue-800 mb-4">Technical Achievement</h4>
              <blockquote className="text-blue-700 leading-relaxed italic">
                "We achieved high F1 scores with minimal tuning. Honest AI's tools made it incredibly easy to experiment, label, retrain, and deploy — all while keeping domain experts in the loop."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Looking Ahead Section */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
            What's Next: Scaling Automation Across Insurance Workflows
          </h2>
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-8 rounded-xl">
            <p className="text-lg text-slate-700 leading-relaxed mb-6">
              Following the success of the claims process transformation, the company is now expanding Honest AI's intelligent automation to additional areas such as underwriting, pricing, and risk modeling.
            </p>
            <p className="text-lg text-slate-700 leading-relaxed">
              With its adaptability to complex workflows and unstructured data, Honest AI's platform is enabling a new era of digital agility in insurance operations.
            </p>
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0" 
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}
          ></div>
        </div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Insurance Operations?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discover how Honest AI can help your organization achieve similar automation results with cutting-edge AI solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://outlook.office.com/bookwithme/user/ca9c5873b47d432993c5ec2306eef937%40satechglobal.us?anonymous" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-blue-900 hover:bg-blue-50 px-8 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl">
                <ExternalLink className="h-5 w-5 mr-2" />
                Get in Touch
              </Button>
            </a>
            <Link to="/case-studies">
              <Button size="lg" variant="outline" className="border-white px-8 py-3 text-base font-semibold rounded-full transition-all duration-300 text-zinc-50 bg-transparent">
                View More Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};

export default InsuranceClaimsDetail;
