
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, ShoppingCart, Cpu, Cloud, GitBranch, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";
import { Helmet } from 'react-helmet-async';

interface RetailMLOpsDetailProps {
  caseStudyId?: string;
}

const RetailMLOpsDetail = ({ caseStudyId }: RetailMLOpsDetailProps) => {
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
    id: "retail-mlops-platform",
    title: "Building a Scalable MLOps Platform for Retail Intelligence",
    subtitle: "Empowering Data-Driven Retail Operations with Enterprise ML Infrastructure",
    client: "Major Retail Chain",
    industry: "Retail",
    image: "https://www.honestai.us/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png",
    overview: "A leading retail chain partnered with Honest AI to build a comprehensive MLOps platform that would enable their data science teams to deploy, monitor, and scale machine learning models across their entire retail ecosystem. The platform needed to handle everything from demand forecasting to personalized recommendations while maintaining enterprise-grade security and compliance.",
    keyResults: [
      {
        text: "Reduced model deployment time from weeks to minutes",
        description: "Automated CI/CD pipelines enabled rapid iteration and deployment of ML models"
      },
      {
        text: "Achieved 99.9% model uptime with automated monitoring",
        description: "Comprehensive monitoring and alerting systems ensured reliable model performance"
      },
      {
        text: "Scaled to support 50+ ML models in production",
        description: "Platform infrastructure handled diverse model types from forecasting to computer vision"
      },
      {
        text: "Improved forecast accuracy by 25% across product categories",
        description: "Advanced ML models delivered superior predictions for inventory management"
      }
    ],
    technologies: [
      {
        name: "Kubernetes & Docker",
        icon: Cloud,
        description: "Container orchestration for scalable model deployment"
      },
      {
        name: "MLflow & Kubeflow",
        icon: GitBranch,
        description: "End-to-end machine learning lifecycle management"
      },
      {
        name: "Apache Airflow",
        icon: Cpu,
        description: "Workflow orchestration and automated data pipelines"
      },
      {
        name: "Monitoring Stack",
        icon: BarChart3,
        description: "Prometheus, Grafana, and custom metrics for model observability"
      }
    ],
    metrics: [
      {
        label: "Deployment Speed",
        value: "99%",
        icon: Clock
      },
      {
        label: "Model Uptime",
        value: "99.9%",
        icon: Target
      },
      {
        label: "Models in Production",
        value: "50+",
        icon: Cpu
      },
      {
        label: "Forecast Improvement",
        value: "25%",
        icon: TrendingUp
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Infrastructure Design and Architecture",
      description: "Designed cloud-native MLOps architecture with automated scaling and enterprise security.",
      icon: Cloud,
      color: "bg-blue-500"
    },
    {
      step: "02", 
      title: "Model Development Environment Setup",
      description: "Created standardized development environments with version control and experiment tracking.",
      icon: GitBranch,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Automated Deployment Pipelines",
      description: "Implemented CI/CD pipelines for seamless model testing, validation, and deployment.",
      icon: Cpu,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Monitoring and Observability",
      description: "Built comprehensive monitoring systems for model performance, drift detection, and alerting.",
      icon: BarChart3,
      color: "bg-blue-600"
    },
    {
      step: "05",
      title: "Data Pipeline Integration",
      description: "Connected real-time and batch data sources with automated feature engineering workflows.",
      icon: Database,
      color: "bg-green-500"
    },
    {
      step: "06",
      title: "Production Scaling and Optimization",
      description: "Optimized resource allocation and implemented auto-scaling for varying demand patterns.",
      icon: Award,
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CaseStudy",
    "name": caseStudy.title,
    "description": caseStudy.overview,
    "author": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"
      }
    },
    "datePublished": "2024-01-01",
    "dateModified": "2024-01-01",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.honestai.us/case-studies/${caseStudy.id}`
    },
    "image": caseStudy.image,
    "about": {
      "@type": "Thing",
      "name": "Retail MLOps Platform"
    }
  };

  return (
    <>
      <Helmet prioritizeSeoTags>
        <title>{`${caseStudy.title} | Retail MLOps Case Study | Honest AI`}</title>
        <meta name="description" content={`Learn how Honest AI built a scalable MLOps platform for retail intelligence, reducing deployment time by 99% and supporting 50+ models in production. Complete case study with technical details.`} />
        <meta name="keywords" content="MLOps platform, retail machine learning, ML deployment, Kubernetes MLOps, retail AI, machine learning operations, data science platform" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={caseStudy.title} />
        <meta property="og:description" content={caseStudy.overview} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.honestai.us/case-studies/${caseStudy.id}`} />
        <meta property="og:image" content={caseStudy.image} />
        <meta property="og:site_name" content="Honest AI" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={caseStudy.title} />
        <meta name="twitter:description" content={caseStudy.overview} />
        <meta name="twitter:image" content={caseStudy.image} />
        <meta name="twitter:site" content="@honestai" />
        
        {/* Article specific tags */}
        <meta property="article:published_time" content="2024-01-01" />
        <meta property="article:author" content="Honest AI" />
        <meta property="article:section" content="Case Studies" />
        <meta property="article:tag" content="Retail" />
        <meta property="article:tag" content="MLOps" />
        <meta property="article:tag" content="Machine Learning" />
        
        <link rel="canonical" href={`https://www.honestai.us/case-studies/${caseStudy.id}`} />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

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
                    <span className="block">Building a Scalable MLOps Platform</span>
                    <span className="block text-blue-400">for Retail Intelligence</span>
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
                
                {/* Enhanced Key Results */}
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
              
              {/* Enhanced Technologies */}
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
              The Challenge: Scaling ML Operations for Enterprise Retail
            </h2>
            <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
              <p className="text-lg text-blue-100 leading-relaxed">
                The retail client's data science team was struggling with manual model deployment processes, inconsistent environments, and lack of monitoring capabilities. Models would take weeks to deploy, and there was no systematic way to track performance or manage model lifecycle across their diverse retail operations.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Process Steps */}
        <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Architecture Overview: How the MLOps Platform Works
              </h2>
              <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
                Each step is executed in clearly separated environments: DataOps, Development, Staging, and Production, ensuring governance and flexibility across the ML lifecycle.
              </p>
            </div>
            
            {/* Process Timeline */}
            <div className="relative">
              {/* Progress Line */}
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-slate-200"></div>
              <div 
                className="absolute left-8 top-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-600 transition-all duration-1000" 
                style={{ height: `${((activeStep + 1) / 5) * 100}%` }}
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

        {/* Modular Pipelines Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6 max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                Accelerating Model Development with Modular Pipelines
              </h2>
              <p className="text-lg text-slate-600">
                A central feature of the platform is its modular pipeline structure, separating the training and inference workflows into reusable components.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 bg-gradient-to-br from-white to-blue-50">
                <CardContent className="p-0">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <GitBranch className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-blue-600 mb-2">Version-Controlled</div>
                  <div className="text-sm font-medium text-slate-600">Pipelines managed via CI/CD for consistency and traceability</div>
                </CardContent>
              </Card>
              
              <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 bg-gradient-to-br from-white to-blue-50">
                <CardContent className="p-0">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Package className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-blue-600 mb-2">Artifact Packaging</div>
                  <div className="text-sm font-medium text-slate-600">Trained models embedded in Python libraries for quick deployment</div>
                </CardContent>
              </Card>
              
              <Card className="text-center p-6 hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:scale-105 bg-gradient-to-br from-white to-blue-50">
                <CardContent className="p-0">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="text-xl font-bold text-blue-600 mb-2">Cost Efficiency</div>
                  <div className="text-sm font-medium text-slate-600">Training occurs once with artifacts reused — reducing cost by up to 3x</div>
                </CardContent>
              </Card>
            </div>

            {/* Results Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
          </div>
        </section>

        {/* Collaboration at Scale Section */}
        <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-8 text-center">
              Solving for Collaboration at Scale
            </h2>
            <div className="space-y-6">
              <p className="text-lg text-slate-700 leading-relaxed">
                Traditional ML workflows often suffer from tightly coupled codebases and shared infrastructure, making collaboration difficult. Challenges such as merge conflicts, deployment bottlenecks, and testing issues can slow innovation.
              </p>
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 p-8 rounded-xl">
                <p className="text-lg text-slate-700 leading-relaxed mb-6">
                  Honest AI introduced a modular sub-pipeline strategy where each team maintains its own independent codebase and CI/CD pipeline. A dedicated orchestration layer aggregates these pipelines into a cohesive ML system.
                </p>
                <h4 className="text-xl font-bold text-slate-800 mb-4">This approach:</h4>
                <ul className="list-disc list-inside text-slate-700 space-y-2">
                  <li>Enables independent development and testing</li>
                  <li>Facilitates parallel deployments without cross-team conflicts</li>
                  <li>Enhances agility by removing centralized code dependencies</li>
                </ul>
              </div>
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
              Ready to Scale Your AI Operations?
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Discover how Honest AI can help your organization build scalable MLOps platforms for sustained AI innovation.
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
    </>
  );
};

export default RetailMLOpsDetail;
