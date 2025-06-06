
import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "@/components/ui/breadcrumb";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from 'react-router-dom';
import { Home, Factory, Settings, BarChart3, Shield, Cog, CheckCircle, Zap } from 'lucide-react';
import { useIsMobile } from "@/hooks/use-mobile";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Helmet } from 'react-helmet-async';

const Manufacturing = () => {
  const location = useLocation();
  const initialRender = useRef(true);
  const isMobile = useIsMobile();
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    if (location.state && location.state.scrollToId) {
      const sectionId = location.state.scrollToId;
      const element = document.getElementById(sectionId);
      
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
      
      window.history.replaceState({}, document.title);
    } else if (initialRender.current) {
      window.scrollTo(0, 0);
      initialRender.current = false;
    }
  }, [location]);

  const aiAgents = [
    {
      title: "Predictive Maintenance Agent",
      description: "Analyze sensor data and equipment performance to predict failures before they occur, reducing downtime and maintenance costs.",
      icon: Settings,
      color: "from-blue-500 to-blue-600"
    },
    {
      title: "Quality Control Inspector",
      description: "Automated visual inspection and defect detection using computer vision to ensure consistent product quality.",
      icon: Shield,
      color: "from-green-500 to-green-600"
    },
    {
      title: "Production Analytics Agent",
      description: "Monitor and optimize production metrics, identifying bottlenecks and efficiency opportunities in real-time.",
      icon: BarChart3,
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Supply Chain Monitor",
      description: "Track inventory levels, supplier performance, and logistics to optimize supply chain operations.",
      icon: Factory,
      color: "from-orange-500 to-orange-600"
    },
    {
      title: "Safety Compliance Agent",
      description: "Monitor workplace safety conditions and ensure compliance with manufacturing regulations and standards.",
      icon: Shield,
      color: "from-red-500 to-red-600"
    },
    {
      title: "Process Optimization Agent",
      description: "Continuously analyze production processes to identify improvements and automate workflow adjustments.",
      icon: Cog,
      color: "from-indigo-500 to-indigo-600"
    }
  ];

  const achievements = [
    {
      metric: "30%",
      description: "Reduction in unplanned downtime"
    },
    {
      metric: "25%",
      description: "Increase in overall equipment effectiveness"
    },
    {
      metric: "40%",
      description: "Improvement in quality control accuracy"
    },
    {
      metric: "20%",
      description: "Reduction in maintenance costs"
    }
  ];

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "AI Solutions for Manufacturing Industry",
    "description": "Custom AI agents for manufacturing automation, predictive maintenance, and operations optimization",
    "provider": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "serviceType": "AI Development for Manufacturing"
  };

  return (
    <>
      <Helmet>
        <title>AI Agents for Manufacturing | Predictive Maintenance & Operations Automation | Honest AI</title>
        <meta name="description" content="Enhance factory and logistics operations with custom AI agents for predictive maintenance, quality inspection, anomaly detection, and production analytics." />
        <link rel="canonical" href="https://www.honestai.us/industries/manufacturing" />
        
        <meta property="og:title" content="AI Agents for Manufacturing | Predictive Maintenance & Operations Automation" />
        <meta property="og:description" content="Honest AI builds domain-specific agents to optimize production, quality control, supply chain monitoring, and predictive analytics in manufacturing." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/industries/manufacturing" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="AI Agents for Manufacturing | Predictive Maintenance & Operations Automation" />
        <meta name="twitter:description" content="Deploy custom AI agents that automate plant operations, detect anomalies, and boost manufacturing efficiency with Honest AI." />
        
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        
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
                  <BreadcrumbLink asChild>
                    <Link to="/#industries" className="text-blue-600 hover:text-blue-800">
                      Industries
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-gray-600 font-medium">
                    Manufacturing
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </section>
        
        {/* Hero Section */}
        <section id="manufacturing-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
          {/* Background with manufacturing-specific image and enhanced blue overlay */}
          <div className="absolute inset-0 z-0">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" 
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')`
              }} 
            />
            {/* Enhanced blue overlay for better content visibility */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#051836]/70 via-[#051836]/75 to-[#0a2851]/80"></div>
          </div>
          
          {/* Main Hero Content */}
          <div className="relative z-10 container mx-auto px-6 py-12 min-h-[calc(81vh-5rem)] flex items-center">
            {isMobile ? (
              /* Mobile Layout: Centered content */
              <div className="w-full space-y-8">
                {/* Mobile: Content section */}
                <div className={`text-center space-y-6 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                  animationDelay: '0.3s'
                }}>
                  {/* Headline */}
                  <div className="space-y-3">
                    <h1 className="text-4xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                      <span className="block">AI That Optimizes</span>
                      <span className="block animate-fade-in glow-text text-blue-400" style={{
                        animationDelay: '0.6s'
                      }}>Manufacturing, Quality, and Uptime</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Enhance production, predict equipment failures, and ensure quality — with manufacturing-grade AI agents delivered in weeks.
                    </p>
                  </div>
                </div>

                {/* Mobile: CTAs */}
                <div className="flex flex-col gap-5 animate-fade-in" style={{
                  animationDelay: '1.2s'
                }}>
                  <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full transform hover:glow-primary">
                      <span className="relative z-10">Start Your AI Pilot</span>
                    </Button>
                  </a>
                  
                  <Link to="/case-studies" className="inline-block group">
                    <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full text-white group-hover:border-blue-300 hover:glow-white">
                      <span className="relative z-10 text-zinc-950">View Case Studies</span>
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              /* Desktop Layout */
              <div className={`w-full items-center`}>
                
                {/* iPad Portrait & 968x2376 specific layout */}
                <div className="hidden md:block xl:hidden">
                  <div className="w-full space-y-8">
                    {/* Content section for iPad portrait */}
                    <div className={`text-center space-y-8 ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`} style={{
                      animationDelay: '0.3s'
                    }}>
                      {/* Headline */}
                      <div className="space-y-3">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                          AI That Optimizes <span style={{
                            animationDelay: '0.6s'
                          }} className="animate-fade-in glow-text text-blue-400">Manufacturing, Quality, and Uptime</span>
                        </h1>
                      </div>
                      
                      {/* Subheading */}
                      <div className="space-y-5 animate-fade-in" style={{
                        animationDelay: '0.9s'
                      }}>
                        <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                          Enhance production, predict equipment failures, and ensure quality — with manufacturing-grade AI agents delivered in weeks.
                        </p>
                      </div>
                      
                      {/* CTAs - iPad portrait */}
                      <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                        animationDelay: '1.2s'
                      }}>
                        <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                          <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                            <span className="relative z-10">Start Your AI Pilot</span>
                          </Button>
                        </a>
                        
                        <Link to="/case-studies" className="inline-block group">
                          <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                            <span className="relative z-10 text-zinc-950">View Case Studies</span>
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Desktop Layout */}
                <div className="hidden xl:flex xl:justify-center xl:items-center w-full">
                  
                  {/* Centered Content (Desktop) */}
                  <div className={`text-center space-y-10 max-w-4xl ${isVisible ? 'animate-slide-up' : 'opacity-0'} transform transition-all duration-700 hover:scale-[1.02]`}>
                    {/* Headline */}
                    <div className="space-y-3">
                      <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold tracking-tight text-white leading-tight transform transition-all duration-700 hover:scale-105 drop-shadow-lg">
                        AI That Optimizes <span style={{
                          animationDelay: '0.6s'
                        }} className="animate-fade-in glow-text text-blue-400">Manufacturing, Quality, and Uptime</span>
                      </h1>
                    </div>
                    
                    {/* Subheading */}
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                        Enhance production, predict equipment failures, and ensure quality — with manufacturing-grade AI agents delivered in weeks.
                      </p>
                    </div>
                    
                    {/* CTAs - Desktop */}
                    <div className="flex flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.2s'
                    }}>
                      <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                          <span className="relative z-10">Start Your AI Pilot</span>
                        </Button>
                      </a>
                      
                      <Link to="/case-studies" className="inline-block group">
                        <Button variant="outline" size="lg" className="border-white hover:bg-white hover:text-slate-900 px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl w-full sm:w-auto text-white group-hover:border-blue-300 hover:glow-white">
                          <span className="relative z-10 text-zinc-950">View Case Studies</span>
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
        
        {/* AI Agents Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                  AI Agents Built for Manufacturing
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Specialized AI solutions designed to meet the unique challenges of manufacturing operations.
                </p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {aiAgents.map((agent, index) => {
                  const IconComponent = agent.icon;
                  return (
                    <Card 
                      key={index}
                      className={`group relative overflow-hidden border border-blue-200 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-gradient-to-br from-white to-blue-50/30 hover:from-blue-50 hover:to-blue-100/50 ${
                        hoveredCard === index ? 'scale-105 shadow-2xl border-blue-300' : 'hover:scale-105'
                      }`}
                      onMouseEnter={() => setHoveredCard(index)}
                      onMouseLeave={() => setHoveredCard(null)}
                    >
                      <CardHeader className="pb-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${agent.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110`}>
                          <IconComponent className="h-7 w-7 text-white" />
                        </div>
                        <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-blue-700 transition-colors duration-300">
                          {agent.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <CardDescription className="text-gray-600 leading-relaxed text-base group-hover:text-blue-600 transition-colors duration-300">
                          {agent.description}
                        </CardDescription>
                      </CardContent>
                      
                      {/* Hover effect overlay */}
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* What You Can Expect Section - Updated background to match homepage */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 animate-fade-in">
                What You Can Expect
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index}
                    className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 shadow-lg hover:shadow-2xl"
                  >
                    <div className="text-4xl md:text-5xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors duration-300">
                      {achievement.metric}
                    </div>
                    <p className="text-gray-200 leading-relaxed group-hover:text-white transition-colors duration-300">
                      {achievement.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Case Study Section */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-200">
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                    Case Study: Global Automotive Manufacturer
                  </h2>
                  <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Enhancing production efficiency and quality control through AI-powered solutions
                  </p>
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4"></div>
                </div>
                
                <div className="grid lg:grid-cols-3 gap-8 mb-8">
                  <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-slate-200">
                    <h3 className="text-xl font-bold text-slate-700 mb-3">Challenge</h3>
                    <p className="text-slate-600">
                      High rates of unplanned downtime and defects were impacting production targets.
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-blue-200">
                    <h3 className="text-xl font-bold text-blue-700 mb-3">Solution</h3>
                    <p className="text-blue-700">
                      Honest AI deployed Predictive Maintenance and Quality Control AI agents integrated with existing MES and ERP systems.
                    </p>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-green-200">
                    <h3 className="text-xl font-bold text-green-700 mb-3">Results</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-700">30%</span>
                        <span className="text-green-600 text-sm">reduction in unplanned downtime</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-700">25%</span>
                        <span className="text-green-600 text-sm">increase in overall equipment effectiveness</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-semibold text-green-700">40%</span>
                        <span className="text-green-600 text-sm">improvement in quality control accuracy</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="text-center">
                  <Link to="/case-studies" className="inline-block group">
                    <Button className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg">
                      View More Case Studies
                      <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">→</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Honest AI Section - Updated background to match What You Can Expect */}
        <section className="py-20 bg-[#051836]">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
                Why Honest AI for Manufacturing?
              </h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 shadow-lg hover:shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300 shadow-md"></div>
                    <p className="text-white text-lg font-medium group-hover:text-blue-200 transition-colors duration-300">
                      Delivered in weeks with validated manufacturing workflows
                    </p>
                  </div>
                </div>
                
                <div className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 shadow-lg hover:shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300 shadow-md"></div>
                    <p className="text-white text-lg font-medium group-hover:text-blue-200 transition-colors duration-300">
                      Integrates with Siemens, SAP, Rockwell, and OSIsoft
                    </p>
                  </div>
                </div>
                
                <div className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 shadow-lg hover:shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300 shadow-md"></div>
                    <p className="text-white text-lg font-medium group-hover:text-blue-200 transition-colors duration-300">
                      Fully auditable and explainable for compliance reviews
                    </p>
                  </div>
                </div>
                
                <div className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20 shadow-lg hover:shadow-2xl">
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full group-hover:scale-150 transition-transform duration-300 shadow-md"></div>
                    <p className="text-white text-lg font-medium group-hover:text-blue-200 transition-colors duration-300">
                      Built for data integrity, security, and scalability
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
                Transform your manufacturing operations with AI
              </h2>
              <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                <Button size="lg" className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl transform shadow-lg">
                  <Zap className="h-5 w-5 mr-2" />
                  <span className="relative z-10">Start Your AI Pilot</span>
                </Button>
              </a>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Manufacturing;
