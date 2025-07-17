import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Heart, Lightbulb, Cog, Database, MessageCircle, Stethoscope, Activity, FileText, Bot, UserCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface DigitalHealthcareDetailProps {
  caseStudyId?: string;
}

const DigitalHealthcareDetail = ({ caseStudyId }: DigitalHealthcareDetailProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [readingProgress, setReadingProgress] = useState(0);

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
    id: "digital-healthcare-ai",
    title: "Scaling Smarter Healthcare with Generative AI Agents",
    subtitle: "Transforming Healthcare Delivery Across India's Digital Health System",
    client: "Leading Indian Digital Health Company",
    industry: "Healthcare Technology",
    image: "/lovable-uploads/f3d7f1d3-5ac0-472d-aedd-94a195a88fb5.png",
    overview: "Faced with the rising burden of chronic diseases such as diabetes and hypertension, a leading Indian digital health company set out to transform how care is delivered and accessed across the country. In a system where doctors may see over 100 patients per day and patients often lack control of their health data, the company identified AI as a path to drive meaningful, scalable change.",
    keyResults: [
      {
        text: "68% reduction in doctor documentation time",
        description: "Clinical assistant agents automated medical record generation and billing processes"
      },
      {
        text: "57% improvement in completeness and accuracy of digital case histories",
        description: "AI-powered record summarization enhanced patient data quality"
      },
      {
        text: "44% increase in adherence to clinical follow-up schedules",
        description: "Patient-facing agents improved engagement with treatment plans"
      },
      {
        text: "52% growth in daily active usage of the PHR app by patients",
        description: "Intelligent health insights drove patient engagement"
      }
    ],
    technologies: [
      {
        name: "Clinical Assistant Agents",
        icon: Stethoscope,
        description: "Voice-to-record conversion and structured case note generation"
      },
      {
        name: "Record Summarization Agents",
        icon: FileText,
        description: "AI-powered analysis of patient history and vital trends"
      },
      {
        name: "Patient Health Record Agents",
        icon: Smartphone,
        description: "Personal health management and condition tracking assistance"
      },
      {
        name: "Clinical Decision Support",
        icon: Bot,
        description: "Real-time insights during patient consultations"
      }
    ],
    metrics: [
      {
        label: "Documentation Time Reduction",
        value: "68%",
        icon: Clock
      },
      {
        label: "Case History Accuracy",
        value: "57%",
        icon: Target
      },
      {
        label: "Follow-up Adherence",
        value: "44%",
        icon: Shield
      },
      {
        label: "PHR App Usage Growth",
        value: "52%",
        icon: Star
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Clinical Data Analysis",
      description: "AI agents analyze patient history, lab results, and vital trends to highlight relevant patterns in real time.",
      icon: Activity,
      color: "bg-blue-500"
    },
    {
      step: "02", 
      title: "Voice-to-Record Conversion",
      description: "Clinical assistant agents transform voice inputs into structured case notes and prescriptions.",
      icon: MessageCircle,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Documentation Automation",
      description: "Automated billing, prescription generation, and diagnostic code suggestions in a single workflow.",
      icon: FileText,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Patient Health Records",
      description: "Patient-facing agents power a PHR app helping individuals interpret, track, and manage health conditions.",
      icon: UserCheck,
      color: "bg-green-500"
    }
  ];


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
            
            {/* Navigation */}
            <div className={`flex justify-start items-center ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              <Link to="/case-studies">
                <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Case Studies
                </Button>
              </Link>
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
                  Scaling Smarter Healthcare <span className="text-blue-400">with Generative AI Agents</span>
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
            The Challenge: Fragmented Data and Administrative Overload
          </h2>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-lg text-blue-100 leading-relaxed">
              The company needed to overcome two major hurdles: unstructured medical data where patient records, consultations, and lab results were fragmented across formats and sources, limiting the ability to generate actionable insights during critical clinical moments; and operational overload where doctors spent disproportionate time on documentation, billing, and paperwork, reducing direct engagement with patients to as little as 3 minutes per visit.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Honest AI Solution: Comprehensive Healthcare AI Platform
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We developed and deployed a suite of custom AI agents purpose-built for frontline healthcare delivery, including clinical assistant agents that transform voice inputs into structured case notes and prescriptions, significantly reducing documentation effort.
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
              Across clinics and digital endpoints, the generative AI agent platform delivered measurable impact in clinical efficiency and patient engagement.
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
            Ready to Transform Your Asset Discovery?
          </h2>
          <p className="text-xl text-blue-200 mb-8 max-w-2xl mx-auto">
            Discover how custom AI agents can revolutionize your digital asset management and content discovery workflows.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
                Start Your AI Journey
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};

export default DigitalHealthcareDetail;