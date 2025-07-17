import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, Mic, Volume2, Brain, Bot, UserCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface SpeechSupportDetailProps {
  caseStudyId?: string;
}

const SpeechSupportDetail = ({ caseStudyId }: SpeechSupportDetailProps) => {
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
    id: "speech-support-ai",
    title: "Enhancing Communication Independence with Generative AI Agents for Speech Support",
    subtitle: "Restoring Speech Confidence for Individuals with Neurological Communication Disorders",
    client: "Leading Neurological Research Institute",
    industry: "Healthcare Research",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
    overview: "A leading research institute specializing in neurological communication disorders set out to improve the daily lives of individuals living with aphasia—a condition that impairs a person's ability to express and understand language. Their mission was to provide patients with tools that restore speech confidence and reduce isolation in everyday interactions.",
    challenge: "Patients with aphasia often struggle with 'word finding', a communication breakdown that severely restricts verbal interaction. The research team faced two significant barriers: traditional assistive technologies required years of development to create meaningful impact, delaying patient benefits; and existing solutions lacked contextual personalization, limiting their ability to support diverse daily scenarios.",
    solution: "We developed and deployed a suite of custom generative AI agents tailored for real-world speech therapy use cases, including environmental context agents that dynamically suggest words based on real-time cues and situational awareness.",
    results: [
      { metric: "63%", description: "increase in successful word retrieval during practice sessions" },
      { metric: "72%", description: "reduction in development time for usable assistive prototypes" },
      { metric: "58%", description: "improvement in self-reported speech confidence" },
      { metric: "49%", description: "decrease in caregiver reliance during basic communication" },
      { metric: "66%", description: "increase in week-over-week usage retention" }
    ]
  };

  const processSteps = [
    {
      icon: <Brain className="w-8 h-8 text-primary" />,
      title: "Contextual Analysis",
      description: "Environmental context agents analyze real-time cues and situational awareness for word suggestions.",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      icon: <Volume2 className="w-8 h-8 text-primary" />,
      title: "Personalized Language Models",
      description: "Models trained on user-specific vocabulary and therapy progress, adapting over time for relevance.",
      bgColor: "bg-purple-50 dark:bg-purple-950/20"
    },
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "Speech Pathologist Augmentation",
      description: "AI agents support clinical staff with session planning, performance tracking, and conversational modeling.",
      bgColor: "bg-green-50 dark:bg-green-950/20"
    },
    {
      icon: <UserCheck className="w-8 h-8 text-primary" />,
      title: "Real-Time Word Retrieval",
      description: "Instant assistance with missing words during live conversations to enhance fluency.",
      bgColor: "bg-orange-50 dark:bg-orange-950/20"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-primary" />,
      title: "Mobile Integration",
      description: "Mobile-friendly prototype for use during live patient sessions and daily interactions.",
      bgColor: "bg-indigo-50 dark:bg-indigo-950/20"
    },
    {
      icon: <Mic className="w-8 h-8 text-primary" />,
      title: "Therapeutic Monitoring",
      description: "Continuous tracking of progress and adaptation to user's evolving communication needs.",
      bgColor: "bg-pink-50 dark:bg-pink-950/20"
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
                    10 min read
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
              Early trials showed substantial progress in therapy outcomes and patient confidence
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
                Recognizing the limitations of conventional therapy tools, the team turned to generative AI to design intelligent, real-time solutions that assist with conversational fluency and word retrieval.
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
              {[
                {
                  icon: <Clock className="w-6 h-6 text-red-500" />,
                  title: "Development Time Constraints",
                  description: "Traditional assistive technologies required years of development, delaying patient benefits"
                },
                {
                  icon: <Target className="w-6 h-6 text-red-500" />,
                  title: "Limited Personalization",
                  description: "Existing solutions lacked contextual personalization for diverse daily scenarios"
                },
                {
                  icon: <Users className="w-6 h-6 text-red-500" />,
                  title: "Word Finding Difficulties",
                  description: "Patients with aphasia struggle with communication breakdowns that restrict verbal interaction"
                },
                {
                  icon: <Heart className="w-6 h-6 text-red-500" />,
                  title: "Social Isolation",
                  description: "Communication difficulties leading to reduced confidence and social interaction"
                }
              ].map((challenge, index) => (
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
              {[
                {
                  icon: <Brain className="w-6 h-6 text-primary" />,
                  title: "Environmental Context Agents",
                  description: "Dynamically suggest words based on real-time cues and situational awareness"
                },
                {
                  icon: <Volume2 className="w-6 h-6 text-primary" />,
                  title: "Personalized Language Models",
                  description: "Trained on user-specific vocabulary and therapy progress, adapting over time for relevance and accuracy"
                },
                {
                  icon: <Bot className="w-6 h-6 text-primary" />,
                  title: "Speech Pathologist Augmentation",
                  description: "Support clinical staff with session planning, performance tracking, and conversational modeling"
                },
                {
                  icon: <Smartphone className="w-6 h-6 text-primary" />,
                  title: "Mobile-Friendly Prototype",
                  description: "Integrated into mobile platform for use during live patient sessions and daily interactions"
                }
              ].map((solution, index) => (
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

      {/* Interactive Process Steps */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Speech Support AI Implementation Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our systematic approach to deploying AI agents for speech therapy and communication support
            </p>
          </div>

          <div className="relative max-w-6xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-secondary hidden lg:block" />

            <div className="space-y-12">
              {processSteps.map((step, index) => (
                <div 
                  key={index} 
                  className={`flex items-center lg:items-start gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  } ${activeStep === index ? 'scale-105' : ''} transition-all duration-500`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <Card className={`p-6 ${step.bgColor} border-primary/20 hover:shadow-xl transition-all duration-300`}>
                      <CardContent className="p-0">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0">
                            {step.icon}
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                            <p className="text-muted-foreground">{step.description}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Timeline Dot */}
                  <div className={`hidden lg:flex w-6 h-6 rounded-full border-4 border-background z-10 ${
                    activeStep === index ? 'bg-primary animate-pulse' : 'bg-primary/50'
                  } transition-all duration-300`} />

                  <div className="flex-1 lg:block hidden" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Results</h2>
            <p className="text-lg leading-relaxed text-muted-foreground mb-12">
              The success of the AI agent framework demonstrates how generative technology can unlock new levels of independence, dignity, and expression for individuals with speech disorders.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: <TrendingUp className="w-8 h-8 text-green-500" />,
                  title: "Enhanced Word Retrieval",
                  description: "Significant increase in successful word retrieval during therapy sessions",
                  impact: "63% success rate improvement"
                },
                {
                  icon: <Heart className="w-8 h-8 text-red-500" />,
                  title: "Improved Confidence",
                  description: "Notable improvement in self-reported speech confidence and communication willingness",
                  impact: "58% confidence improvement"
                },
                {
                  icon: <Users className="w-8 h-8 text-blue-500" />,
                  title: "Reduced Dependency",
                  description: "Decreased reliance on caregivers during basic communication interactions",
                  impact: "49% reduction in caregiver reliance"
                },
                {
                  icon: <Zap className="w-8 h-8 text-purple-500" />,
                  title: "Rapid Development",
                  description: "Accelerated development time for usable assistive technology prototypes",
                  impact: "72% faster development"
                }
              ].map((benefit, index) => (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="text-center">
                      <div className="mb-4 flex justify-center">
                        {benefit.icon}
                      </div>
                      <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                      <p className="text-muted-foreground mb-4">{benefit.description}</p>
                      <div className="text-lg font-bold text-primary">{benefit.impact}</div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Asset Discovery?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Discover how custom AI agents can revolutionize your digital asset management and content discovery workflows.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Start Your AI Journey
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};

export default SpeechSupportDetail;