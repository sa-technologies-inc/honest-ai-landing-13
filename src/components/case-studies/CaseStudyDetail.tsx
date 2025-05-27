
import { useEffect, useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Clock, Building2, CheckCircle, TrendingUp, Users, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CaseStudyDetailProps {
  caseStudyId?: string;
}

const CaseStudyDetail = ({ caseStudyId }: CaseStudyDetailProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    window.scrollTo(0, 0);
  }, []);

  // For now, we'll show the financial advisory case study
  const caseStudy = {
    id: "financial-advisory-gen-ai",
    title: "Transforming Financial Advisory Workflows with Gen AI",
    subtitle: "Enabling Intelligent Efficiency in Financial Services",
    client: "Prominent Financial Institution",
    industry: "Financial Services",
    timeline: "6 weeks",
    image: "/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png",
    overview: "In today's dynamic financial environment, staying competitive means embracing technology that improves speed, accuracy, and productivity. A prominent financial institution, seeking to modernize its corporate advisory operations, partnered with Honest AI to automate labor-intensive documentation processes using cutting-edge generative AI.",
    keyResults: [
      "Reduced documentation time from hours to minutes",
      "Increased advisor productivity significantly",
      "Enhanced regulatory compliance confidence",
      "Enabled strategic refocus on client engagement"
    ],
    technologies: ["Generative AI", "Long-context Multimodal AI", "Speaker Diarization", "Cloud Infrastructure"]
  };

  return (
    <article className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] w-full overflow-hidden">
        {/* Background with overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: `url('${caseStudy.image}')`
          }} />
          <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/80 via-[#051836]/85 to-[#0a2851]/90"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 py-12 min-h-[60vh] flex items-center">
          <div className="w-full space-y-8">
            
            {/* Back Button */}
            <div className={`${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              <Link to="/case-studies">
                <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Case Studies
                </Button>
              </Link>
            </div>
            
            {/* Meta Info */}
            <div className={`flex flex-wrap gap-4 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
              <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30">
                <Building2 className="h-3 w-3 mr-1" />
                {caseStudy.industry}
              </Badge>
              <Badge className="bg-green-500/20 text-green-300 border-green-400/30">
                <Clock className="h-3 w-3 mr-1" />
                {caseStudy.timeline}
              </Badge>
            </div>
            
            {/* Title */}
            <div className={`space-y-4 ${isVisible ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: '0.4s' }}>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight">
                {caseStudy.title}
              </h1>
              <p className="text-xl md:text-2xl text-blue-300 font-medium">
                {caseStudy.subtitle}
              </p>
            </div>
            
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              Project Overview
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              {caseStudy.overview}
            </p>
          </div>
          
          {/* Key Results Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {caseStudy.keyResults.map((result, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-4 bg-white rounded-lg border border-slate-200 shadow-sm animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CheckCircle className="h-6 w-6 text-green-500 mt-0.5 flex-shrink-0" />
                <span className="text-slate-700 font-medium">{result}</span>
              </div>
            ))}
          </div>
          
          {/* Technologies */}
          <div className="text-center">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Technologies Used</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {caseStudy.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="px-4 py-2">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
                The Challenge: Manual Documentation Bottlenecks
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Financial advisors in the corporate banking sector are required to meticulously document each client interaction, particularly when offering investment guidance.
                </p>
                <p>
                  This manual process—often involving hours spent listening to recordings, extracting key data, and formatting advisory summaries—significantly limited advisors' ability to focus on client engagement.
                </p>
                <p>
                  It introduced inefficiencies, inconsistencies, and potential compliance risks.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-8 border border-red-100">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-red-600">
                    <Clock className="h-6 w-6" />
                    <span className="font-semibold">Time-Intensive Process</span>
                  </div>
                  <div className="flex items-center gap-3 text-red-600">
                    <Users className="h-6 w-6" />
                    <span className="font-semibold">Reduced Client Focus</span>
                  </div>
                  <div className="flex items-center gap-3 text-red-600">
                    <Shield className="h-6 w-6" />
                    <span className="font-semibold">Compliance Risks</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Honest AI Solution: End-to-End Automation with Gen AI
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              To address these challenges, Honest AI implemented a robust multi-stage generative AI system. Designed with scalability and accuracy in mind, the system leveraged long-context multimodal AI capabilities.
            </p>
          </div>
          
          {/* Process Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Advisor Interface and Data Ingestion",
                description: "Advisors select recorded client calls through a user-friendly web interface for secure processing.",
                icon: Users
              },
              {
                step: "02",
                title: "Audio Chunking for Scalable Processing",
                description: "Audio is segmented into manageable chunks for efficient processing of extended conversations.",
                icon: Zap
              },
              {
                step: "03",
                title: "Diarization and Structured Transcription",
                description: "Advanced transcription with speaker diarization preserves numerical precision and context.",
                icon: Shield
              },
              {
                step: "04",
                title: "Automated Fact Extraction",
                description: "AI identifies and extracts client-specific data like investment objectives and risk appetite.",
                icon: TrendingUp
              },
              {
                step: "05",
                title: "Tailored Summary Generation",
                description: "Generates multilingual summaries customized to documentation fields with regulatory compliance.",
                icon: CheckCircle
              },
              {
                step: "06",
                title: "Evaluation and Finalization",
                description: "Multiple variants assessed using proprietary evaluation service for clarity and completeness.",
                icon: Building2
              }
            ].map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm animate-fade-in transform transition-all duration-500 hover:shadow-lg hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                      {step.step}
                    </div>
                    <IconComponent className="h-6 w-6 text-blue-500" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 mb-3">{step.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
              The Results: Efficiency and Strategic Refocus
            </h2>
            <p className="text-lg text-slate-600">
              By adopting Honest AI's automation solution, the financial institution realized significant time savings and productivity improvements.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8 border border-green-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Time Savings</h3>
              <p className="text-slate-600 mb-4">
                What once took over an hour per client session can now be completed in minutes.
              </p>
              <div className="text-3xl font-bold text-green-600">90%+ Reduction</div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">Strategic Focus</h3>
              <p className="text-slate-600 mb-4">
                Advisors redirected focus toward strategic client engagement and value-added activities.
              </p>
              <div className="text-3xl font-bold text-blue-600">Enhanced ROI</div>
            </div>
          </div>
        </div>
      </section>

      {/* Future Outlook */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6">
            Looking Ahead: Scaling Innovation
          </h2>
          <div className="space-y-4 text-slate-600 leading-relaxed mb-8">
            <p>
              The successful rollout of this AI-driven documentation solution laid the groundwork for broader automation initiatives.
            </p>
            <p>
              The institution is now exploring additional applications of Honest AI's capabilities across other departments, including compliance, customer service, and risk analysis.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
            <p className="text-lg text-slate-700 italic font-medium">
              "This case study underscores the potential of generative AI to transform traditional workflows and empower professionals to focus on value-added tasks. Honest AI continues to lead the charge in delivering scalable, secure, and intelligent automation solutions for forward-thinking enterprises."
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Workflows?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Discover how Honest AI can help your organization achieve similar results with cutting-edge AI solutions.
          </p>
          <div className="space-x-4">
            <a href="https://outlook.office.com/bookwithme/user/ca9c5873b47d432993c5ec2306eef937%40satechglobal.us?anonymous" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl">
                Schedule a Consultation
              </Button>
            </a>
            <Link to="/case-studies">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-3 text-base font-semibold rounded-full transition-all duration-300">
                View More Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
};

export default CaseStudyDetail;
