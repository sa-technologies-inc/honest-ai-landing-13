import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Heart, Lightbulb, Cog, Database, MessageCircle, Mic, Volume2, Brain, Bot, UserCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface SpeechSupportDetailProps {
  caseStudyId?: string;
}

const SpeechSupportDetail = ({ caseStudyId }: SpeechSupportDetailProps) => {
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
    id: "speech-support-ai",
    title: "Enhancing Communication Independence with Generative AI Agents for Speech Support",
    subtitle: "Restoring Speech Confidence for Individuals with Neurological Communication Disorders",
    client: "Leading Neurological Research Institute",
    industry: "Healthcare Research",
    image: "/lovable-uploads/cd6848d1-974e-48f3-a84d-f9da769bb03f.png",
    overview: "A leading research institute specializing in neurological communication disorders set out to improve the daily lives of individuals living with aphasia—a condition that impairs a person's ability to express and understand language. Their mission was to provide patients with tools that restore speech confidence and reduce isolation in everyday interactions.",
    keyResults: [
      {
        text: "63% increase in successful word retrieval during practice sessions",
        description: "Environmental context agents enhanced real-time word suggestion accuracy"
      },
      {
        text: "72% reduction in development time for usable assistive prototypes",
        description: "AI-powered rapid prototyping accelerated therapy tool creation"
      },
      {
        text: "58% improvement in self-reported speech confidence",
        description: "Personalized language models boosted patient confidence levels"
      },
      {
        text: "49% decrease in caregiver reliance during basic communication",
        description: "Enhanced independence through intelligent speech assistance"
      }
    ],
    technologies: [
      {
        name: "Environmental Context Agents",
        icon: Brain,
        description: "Dynamic word suggestions based on real-time cues and situational awareness"
      },
      {
        name: "Personalized Language Models",
        icon: Volume2,
        description: "Models trained on user-specific vocabulary and therapy progress"
      },
      {
        name: "Speech Pathologist Augmentation",
        icon: Bot,
        description: "AI agents supporting clinical staff with session planning and performance tracking"
      },
      {
        name: "Real-Time Word Retrieval",
        icon: UserCheck,
        description: "Instant assistance with missing words during live conversations"
      }
    ],
    metrics: [
      {
        label: "Word Retrieval Success",
        value: "63%",
        icon: Clock
      },
      {
        label: "Development Time Reduction",
        value: "72%",
        icon: Target
      },
      {
        label: "Speech Confidence Improvement",
        value: "58%",
        icon: Shield
      },
      {
        label: "Independence Increase",
        value: "49%",
        icon: Star
      }
    ]
  };

  const processSteps = [
    {
      step: "01",
      title: "Contextual Analysis",
      description: "Environmental context agents analyze real-time cues and situational awareness for word suggestions.",
      icon: Brain,
      color: "bg-blue-500"
    },
    {
      step: "02", 
      title: "Personalized Language Models",
      description: "Models trained on user-specific vocabulary and therapy progress, adapting over time for relevance.",
      icon: Volume2,
      color: "bg-indigo-500"
    },
    {
      step: "03",
      title: "Speech Pathologist Augmentation",
      description: "AI agents support clinical staff with session planning, performance tracking, and conversational modeling.",
      icon: Bot,
      color: "bg-purple-500"
    },
    {
      step: "04",
      title: "Real-Time Word Retrieval",
      description: "Instant assistance with missing words during live conversations to enhance fluency.",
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
                  Enhancing Communication Independence <span className="text-blue-400">with Generative AI Agents for Speech Support</span>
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
            The Challenge: Word Finding and Social Isolation
          </h2>
          <div className="bg-white/10 border-l-4 border-blue-400 p-6 rounded-lg backdrop-blur-sm">
            <p className="text-lg text-blue-100 leading-relaxed">
              Patients with aphasia often struggle with 'word finding', a communication breakdown that severely restricts verbal interaction. The research team faced two significant barriers: traditional assistive technologies required years of development to create meaningful impact, delaying patient benefits; and existing solutions lacked contextual personalization, limiting their ability to support diverse daily scenarios.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Process Steps */}
      <section className="py-16 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Honest AI Solution: Intelligent Speech Assistance Platform
            </h2>
            <p className="text-lg text-slate-600 max-w-4xl mx-auto leading-relaxed">
              We developed and deployed a suite of custom generative AI agents tailored for real-world speech therapy use cases, including environmental context agents that dynamically suggest words based on real-time cues and situational awareness.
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
              Early trials showed substantial progress in therapy outcomes and patient confidence with measurable improvements in communication independence.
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

export default SpeechSupportDetail;