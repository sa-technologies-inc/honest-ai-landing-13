import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { TrendingUp, Shield, FileText, Search, CheckCircle, Zap, Home, Users, Award } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

const AIDueDiligence = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsVisible(true);
    if (location.state?.scrollToId) {
      const element = document.getElementById(location.state.scrollToId);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({
            behavior: 'smooth'
          });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const achievements = [
    { metric: "70%", description: "faster alpha decisions" },
    { metric: "2x", description: "pipeline without extra hiring" },
    { metric: "95%", description: "audit-grade accuracy" },
    { metric: "0%", description: "data retention policy" }
  ];

  const testimonials = [
    {
      quote: "This is the first AI tool that actually understands how we work. It doesn't just summarize—it breaks the business apart and gives us answers we can act on.",
      author: "Principal, PE Fund ($40B+ AUM)"
    },
    {
      quote: "We've cut diligence time by 70%, and doubled the number of deals our team can handle. And the accuracy? Flawless.",
      author: "Partner, Growth Equity Firm"
    },
    {
      quote: "It connects every output to the source file. That level of clarity is non-negotiable for us.",
      author: "VP, Mid-Market PE Fund"
    },
    {
      quote: "This isn't AI theater. It's deal clarity at speed.",
      author: "Associate, Buyout Fund"
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Due Diligence",
    "description": "Smarter Deal Analysis. Real Alpha, Real Fast. Turn raw deal files into structured, investor-ready insights in minutes—not days.",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.us"
    },
    "serviceType": "AI Due Diligence",
    "areaServed": "Global"
  };

  return (
    <>
      <Helmet>
        <title>AI Due Diligence | Smarter Deal Analysis Real Alpha Real Fast | Honest AI</title>
        <meta name="description" content="Turn raw deal files into structured, investor-ready insights in minutes—not days. AI-powered due diligence agent automates data slicing, runs real calculations, and highlights what matters most." />
        <meta name="keywords" content="AI due diligence, deal analysis, financial risk assessment, investment analysis, private equity AI, venture capital AI, deal flow automation, diligence automation" />
        
        <meta property="og:title" content="AI Due Diligence | Smarter Deal Analysis Real Alpha Real Fast | Honest AI" />
        <meta property="og:description" content="Turn raw deal files into structured, investor-ready insights in minutes—not days." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://honestai.us/ai-due-diligence" />
        <meta property="og:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Due Diligence | Honest AI" />
        <meta name="twitter:description" content="Turn raw deal files into structured, investor-ready insights in minutes—not days." />
        <meta name="twitter:image" content="/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href="https://honestai.us/ai-due-diligence" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>
        
        <section className="bg-gray-50 py-4 border-b">
          <div className="container mx-auto px-6">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="flex items-center gap-1 text-blue-600 hover:text-blue-800">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-gray-600 font-medium">
                    AI Due Diligence
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section id="due-diligence-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
          <div className="absolute inset-0 z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" 
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
              }} 
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/70 via-[#051836]/75 to-[#0a2851]/80"></div>
          </div>
          
          <div className="relative z-10 container mx-auto px-6 py-12 min-h-[calc(81vh-5rem)] flex items-center">
            {isMobile ? (
              <div className="w-full space-y-8">
                <div className={`text-center space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                  animationDelay: '0.3s'
                }}>
                  <div className="space-y-3">
                    <h1 className="text-4xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                      <span className="block">AI Due Diligence</span>
                      <span className="block animate-fade-in glow-text text-blue-400" style={{
                        animationDelay: '0.6s'
                      }}>Smarter Deal Analysis. Real Alpha, Real Fast.</span>
                    </h1>
                  </div>
                  
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Turn raw deal files into structured, investor-ready insights in minutes—not days. Our AI-powered due diligence agent automates data slicing, runs real calculations, and highlights what matters most—so you can act faster, with sharper conviction.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-5 animate-fade-in" style={{
                  animationDelay: '1.2s'
                }}>
                  <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full transform hover:glow-primary">
                      <span className="relative z-10">Request a Demo</span>
                    </Button>
                  </a>
                </div>
              </div>
            ) : (
              <div className={`w-full items-center`}>
                <div className="hidden md:block xl:hidden">
                  <div className="w-full space-y-8">
                    <div className={`text-center space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                      animationDelay: '0.3s'
                    }}>
                      <div className="space-y-3">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                          AI Due Diligence <span style={{
                            animationDelay: '0.6s'
                          }} className="animate-fade-in glow-text text-blue-400">Smarter Deal Analysis. Real Alpha, Real Fast.</span>
                        </h1>
                      </div>
                      
                      <div className="space-y-5 animate-fade-in" style={{
                        animationDelay: '0.9s'
                      }}>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                          Turn raw deal files into structured, investor-ready insights in minutes—not days. Our AI-powered due diligence agent automates data slicing, runs real calculations, and highlights what matters most—so you can act faster, with sharper conviction.
                        </p>
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                        animationDelay: '1.2s'
                      }}>
                        <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                            <span className="relative z-10">Request a Demo</span>
                          </Button>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="hidden xl:flex xl:justify-center xl:items-center w-full">
                  <div className={`text-center space-y-10 max-w-4xl ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
                    <div className="space-y-3">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                        AI Due Diligence <span style={{
                          animationDelay: '0.6s'
                        }} className="animate-fade-in glow-text text-blue-400">Smarter Deal Analysis. Real Alpha, Real Fast.</span>
                      </h1>
                    </div>
                    
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                        Turn raw deal files into structured, investor-ready insights in minutes—not days. Our AI-powered due diligence agent automates data slicing, runs real calculations, and highlights what matters most—so you can act faster, with sharper conviction.
                      </p>
                    </div>
                    
                    <div className="flex flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.2s'
                    }}>
                      <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                          <span className="relative z-10">Request a Demo</span>
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* Built for Investors Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  Built for Investors. Designed for Speed.
                </h2>
                <p className="text-xl text-gray-600 max-w-4xl mx-auto">
                  Get the edge you need with diligence that doesn't just summarize—but analyzes, calculates, and explains. Our agent uncovers key trends, margin pressures, growth drivers, and anomalies across the full data stack, so your team can:
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <Zap className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Say no faster</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Say yes with confidence</h3>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50">
                  <CardContent className="p-8 text-center">
                    <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Scale without burnout</h3>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-gray-50 rounded-lg p-8 mb-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Enterprise-grade security at the core</h3>
                <p className="text-gray-600 text-center mb-6">Your files are never stored, trained on, or exposed.</p>
                <div className="grid md:grid-cols-4 gap-6 text-center">
                  <div>
                    <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">No training on your data</p>
                  </div>
                  <div>
                    <FileText className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Zero data retention</p>
                  </div>
                  <div>
                    <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Fully encrypted</p>
                  </div>
                  <div>
                    <Award className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">SOC2 Type I certified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Top Funds Choose Section */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  Why Top Funds Choose Our AI Agent
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8">
                    <TrendingUp className="h-12 w-12 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Faster Alpha Decisions</h3>
                    <p className="text-gray-600">Kill weak deals in hours, not weeks. Double down on winners before the market even blinks.</p>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8">
                    <Users className="h-12 w-12 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Scale Deal Flow, Not Headcount</h3>
                    <p className="text-gray-600">Handle 2x the pipeline with zero extra hiring. Automate the grunt work—cleaning, cuts, modeling, and validation.</p>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8">
                    <Shield className="h-12 w-12 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Real Math. Zero Hallucinations.</h3>
                    <p className="text-gray-600">Get reliable, audit-grade outputs you can trust—built from the raw source files, not surface-level summaries.</p>
                  </CardContent>
                </Card>
                
                <Card className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                  <CardContent className="p-8">
                    <Search className="h-12 w-12 text-blue-500 mb-4" />
                    <h3 className="text-xl font-bold text-gray-900 mb-3">Transparency You Can Defend</h3>
                    <p className="text-gray-600">Every metric links back to the original file. Download Excel-ready reports and validate every assumption.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Built by Investors Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                Built by Investors. Not Just Engineers.
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                We didn't build this tool from the outside—we built it from the inside. Our AI due diligence agent was designed by people who've lived in data rooms, sliced retention curves, and sat through committee meetings. It's not a co-pilot gimmick—it's the tool we wished we had.
              </p>
              <p className="text-2xl font-bold text-blue-600">
                Move fast. Think deep. Back better deals.
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
                  What Real Investors Are Saying
                </h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {testimonials.map((testimonial, index) => (
                  <Card key={index} className="group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white">
                    <CardContent className="p-8">
                      <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                      <p className="font-semibold text-gray-900">– {testimonial.author}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* From Raw Files Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                From Raw Files to Real Insight
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Upload deal data. Get structured, investor-ready output—cleaned, modeled, explained.
              </p>
              <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 transform hover:glow-primary">
                  <span className="relative z-10">Try the Agent on Your Deal</span>
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-20 bg-blue-600">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-4 gap-8 text-center">
                {achievements.map((achievement, index) => (
                  <div key={index} className="text-white">
                    <div className="text-4xl md:text-5xl font-bold mb-2">{achievement.metric}</div>
                    <p className="text-blue-100">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        
        <Footer />
      </main>
    </>
  );
};

export default AIDueDiligence;