import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap, Star, Award, Target, BarChart3, ExternalLink, Share2, Download, Heart, Lightbulb, Cog, Database, Mail, MessageCircle, Facebook, Twitter, Linkedin, Copy, Stethoscope, Activity, FileText, Bot, UserCheck, Smartphone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from "@/hooks/use-toast";

interface DigitalHealthcareDetailProps {
  caseStudyId?: string;
}

const DigitalHealthcareDetail = ({ caseStudyId }: DigitalHealthcareDetailProps) => {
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
    id: "digital-healthcare-ai",
    title: "Scaling Smarter Healthcare with Generative AI Agents",
    subtitle: "Transforming Healthcare Delivery Across India's Digital Health System",
    client: "Leading Indian Digital Health Company",
    industry: "Healthcare Technology",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    overview: "Faced with the rising burden of chronic diseases such as diabetes and hypertension, a leading Indian digital health company set out to transform how care is delivered and accessed across the country. In a system where doctors may see over 100 patients per day and patients often lack control of their health data, the company identified AI as a path to drive meaningful, scalable change.",
    challenge: "The company needed to overcome two major hurdles: unstructured medical data where patient records, consultations, and lab results were fragmented across formats and sources, limiting the ability to generate actionable insights during critical clinical moments; and operational overload where doctors spent disproportionate time on documentation, billing, and paperwork, reducing direct engagement with patients to as little as 3 minutes per visit.",
    solution: "We developed and deployed a suite of custom AI agents purpose-built for frontline healthcare delivery, including clinical assistant agents that transform voice inputs into structured case notes and prescriptions, significantly reducing documentation effort.",
    results: [
      { metric: "68%", description: "reduction in doctor documentation time" },
      { metric: "57%", description: "improvement in completeness and accuracy of digital case histories" },
      { metric: "44%", description: "increase in adherence to clinical follow-up schedules" },
      { metric: "39%", description: "more time spent per patient on clinical conversation" },
      { metric: "52%", description: "growth in daily active usage of the PHR app by patients" }
    ]
  };

  const processSteps = [
    {
      icon: <Stethoscope className="w-8 h-8 text-primary" />,
      title: "Clinical Data Analysis",
      description: "AI agents analyze patient history, lab results, and vital trends to highlight relevant patterns in real time.",
      bgColor: "bg-blue-50 dark:bg-blue-950/20"
    },
    {
      icon: <Activity className="w-8 h-8 text-primary" />,
      title: "Voice-to-Record Conversion",
      description: "Clinical assistant agents transform voice inputs into structured case notes and prescriptions.",
      bgColor: "bg-purple-50 dark:bg-purple-950/20"
    },
    {
      icon: <FileText className="w-8 h-8 text-primary" />,
      title: "Documentation Automation",
      description: "Automated billing, prescription generation, and diagnostic code suggestions in a single workflow.",
      bgColor: "bg-green-50 dark:bg-green-950/20"
    },
    {
      icon: <Bot className="w-8 h-8 text-primary" />,
      title: "Patient Health Records",
      description: "Patient-facing agents power a PHR app helping individuals interpret, track, and manage health conditions.",
      bgColor: "bg-orange-50 dark:bg-orange-950/20"
    },
    {
      icon: <UserCheck className="w-8 h-8 text-primary" />,
      title: "Clinical Decision Support",
      description: "Real-time insights and recommendations during patient consultations for better-informed decisions.",
      bgColor: "bg-indigo-50 dark:bg-indigo-950/20"
    },
    {
      icon: <Smartphone className="w-8 h-8 text-primary" />,
      title: "Digital Health Platform",
      description: "Integration with Eka Doc, Voice2RX, and DocAssist platforms for comprehensive healthcare delivery.",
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
                    11 min read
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
              Across clinics and digital endpoints, the generative AI agent platform delivered measurable impact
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
                The mission was clear: empower doctors with decision-support tools and reduce administrative strain, while giving patients access to actionable, real-time health insights.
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
                  icon: <Database className="w-6 h-6 text-red-500" />,
                  title: "Unstructured Medical Data",
                  description: "Patient records, consultations, and lab results fragmented across formats and sources"
                },
                {
                  icon: <Clock className="w-6 h-6 text-red-500" />,
                  title: "Operational Overload",
                  description: "Doctors spending excessive time on documentation, billing, and paperwork"
                },
                {
                  icon: <Users className="w-6 h-6 text-red-500" />,
                  title: "Limited Patient Engagement",
                  description: "Reduced direct engagement with patients due to administrative burden"
                },
                {
                  icon: <Target className="w-6 h-6 text-red-500" />,
                  title: "Fragmented Care History",
                  description: "Poor visibility into care history and limited patient adherence tracking"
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
                  icon: <Activity className="w-6 h-6 text-primary" />,
                  title: "Clinical Assistant Agents",
                  description: "Transform voice inputs into structured case notes and prescriptions, reducing documentation effort"
                },
                {
                  icon: <FileText className="w-6 h-6 text-primary" />,
                  title: "Record Summarization Agents",
                  description: "Analyze patient history, lab results, and vital trends to highlight relevant patterns in real time"
                },
                {
                  icon: <Smartphone className="w-6 h-6 text-primary" />,
                  title: "Patient-Facing Agents",
                  description: "Power a Personal Health Record app helping individuals interpret, track, and manage health conditions"
                },
                {
                  icon: <Bot className="w-6 h-6 text-primary" />,
                  title: "Doctor Automation Agents",
                  description: "Integrate billing, prescription generation, and diagnostic code suggestions into a single workflow"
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
            <h2 className="text-3xl font-bold mb-4">Healthcare AI Implementation Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our systematic approach to deploying AI agents in healthcare environments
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
              These improvements have enabled better-informed clinical decisions, improved patient engagement, and laid the foundation for long-term chronic care management across India's healthcare system.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  icon: <TrendingUp className="w-8 h-8 text-green-500" />,
                  title: "Improved Clinical Efficiency",
                  description: "Significant reduction in documentation time allowing more focus on patient care",
                  impact: "68% reduction in documentation time"
                },
                {
                  icon: <Heart className="w-8 h-8 text-red-500" />,
                  title: "Enhanced Patient Care",
                  description: "Better-informed clinical decisions and improved patient engagement through AI insights",
                  impact: "39% more clinical conversation time"
                },
                {
                  icon: <Shield className="w-8 h-8 text-blue-500" />,
                  title: "Digital Health Compliance",
                  description: "Secure operation within India's digital health infrastructure and DPDP Act compliance",
                  impact: "Full regulatory compliance"
                },
                {
                  icon: <Lightbulb className="w-8 h-8 text-purple-500" />,
                  title: "Chronic Care Management",
                  description: "Foundation for long-term chronic care management across India's healthcare system",
                  impact: "44% improvement in follow-up adherence"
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

export default DigitalHealthcareDetail;