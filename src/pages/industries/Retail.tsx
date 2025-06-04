
import { useEffect, useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShoppingCart, Bot, TrendingUp, Target, Eye, RotateCcw, Zap, Users, BarChart3, ShoppingBag, CheckCircle } from 'lucide-react';

const Retail = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const aiAgents = [
    {
      icon: Bot,
      title: "Customer Service AI",
      description: "Resolve over 80% of routine customer queries with natural language agents that operate across chat, email, and voice.",
      color: "bg-blue-500"
    },
    {
      icon: BarChart3,
      title: "Inventory Optimizer",
      description: "Forecast demand by product, store, and season with AI that dynamically adjusts stocking to prevent overstock and outages.",
      color: "bg-green-500"
    },
    {
      icon: Target,
      title: "Personalization Engine",
      description: "Increase conversion and retention with tailored product recommendations based on behavior, preferences, and real-time context.",
      color: "bg-purple-500"
    },
    {
      icon: TrendingUp,
      title: "Dynamic Pricing Agent",
      description: "Adapt pricing strategies to real-time market signals, competitor movements, and customer segments.",
      color: "bg-orange-500"
    },
    {
      icon: RotateCcw,
      title: "Returns Prediction AI",
      description: "Predict return likelihood at the point of checkout and apply proactive interventions to reduce return rates.",
      color: "bg-red-500"
    },
    {
      icon: Eye,
      title: "Shelf Vision AI",
      description: "Use computer vision to monitor shelf health, ensure planogram compliance, and trigger restocks.",
      color: "bg-indigo-500"
    }
  ];

  const achievements = [
    { metric: "34%", description: "increase in online sales conversion with AI-driven personalization" },
    { metric: "22%", description: "improvement in inventory turnover within 90 days" },
    { metric: "18%", description: "reduction in return volume through predictive insights" },
    { metric: "90%", description: "automation of customer support queries" }
  ];

  const caseStudyResults = [
    { metric: "21%", description: "reduction in support headcount needs" },
    { metric: "$1.8M", description: "saved via optimized inventory flow" },
    { metric: "27 points", description: "CX scores improved" }
  ];

  const benefits = [
    "Delivered in weeks, not quarters",
    "Ready-to-integrate with Shopify, Magento, Salesforce Commerce Cloud",
    "Full transparency, explainable AI models",
    "Designed for global scalability and brand consistency"
  ];

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <section id="retail-hero" className="relative min-h-[81vh] w-full overflow-hidden pt-20">
        {/* Background with retail-specific image and enhanced blue overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105" style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2340&q=80')`
          }} />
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
                    <span className="block">Smarter Retail Starts with</span>
                    <span className="block animate-fade-in glow-text text-blue-400" style={{
                      animationDelay: '0.6s'
                    }}>Intelligent AI Agents</span>
                  </h1>
                </div>
                
                {/* Subheading */}
                <div className="space-y-5 animate-fade-in" style={{
                  animationDelay: '0.9s'
                }}>
                  <p className="text-lg text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                    Deliver hyper-personalized customer experiences, optimize inventory, and boost margins with AI built for modern commerce — delivered in weeks.
                  </p>
                </div>
              </div>

              {/* Mobile: CTAs */}
              <div className="flex flex-col gap-5 animate-fade-in" style={{
                animationDelay: '1.2s'
              }}>
                <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full transform hover:glow-primary">
                    <span className="relative z-10">Book a Strategy Call</span>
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
                        Smarter Retail Starts with <span style={{
                          animationDelay: '0.6s'
                        }} className="animate-fade-in glow-text text-blue-400">Intelligent AI Agents</span>
                      </h1>
                    </div>
                    
                    {/* Subheading */}
                    <div className="space-y-5 animate-fade-in" style={{
                      animationDelay: '0.9s'
                    }}>
                      <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                        Deliver hyper-personalized customer experiences, optimize inventory, and boost margins with AI built for modern commerce — delivered in weeks.
                      </p>
                    </div>
                    
                    {/* CTAs - iPad portrait */}
                    <div className="flex flex-col sm:flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                      animationDelay: '1.2s'
                    }}>
                      <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                        <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                          <span className="relative z-10">Book a Strategy Call</span>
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
                      Smarter Retail Starts with <span style={{
                        animationDelay: '0.6s'
                      }} className="animate-fade-in glow-text text-blue-400">Intelligent AI Agents</span>
                    </h1>
                  </div>
                  
                  {/* Subheading */}
                  <div className="space-y-5 animate-fade-in" style={{
                    animationDelay: '0.9s'
                  }}>
                    <p className="text-lg md:text-xl text-gray-200 leading-relaxed font-medium transform transition-all duration-500 hover:text-white hover:scale-[1.02] drop-shadow-sm">
                      Deliver hyper-personalized customer experiences, optimize inventory, and boost margins with AI built for modern commerce — delivered in weeks.
                    </p>
                  </div>
                  
                  {/* CTAs - Desktop */}
                  <div className="flex flex-row gap-5 pt-3 animate-fade-in justify-center" style={{
                    animationDelay: '1.2s'
                  }}>
                    <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-7 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl group-hover:bg-blue-500 w-full sm:w-auto transform hover:glow-primary">
                        <span className="relative z-10">Book a Strategy Call</span>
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
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                AI Agents Tailored for Retail
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized AI solutions designed to transform every aspect of your retail operations
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {aiAgents.map((agent, index) => {
                const IconComponent = agent.icon;
                return (
                  <Card 
                    key={index}
                    className={`group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                      hoveredCard === index ? 'scale-105' : 'hover:scale-105'
                    }`}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 opacity-90"></div>
                    <CardHeader className="relative z-10 pb-4">
                      <div className={`w-14 h-14 rounded-xl ${agent.color} flex items-center justify-center mb-4 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                        <IconComponent className="h-7 w-7 text-white" />
                      </div>
                      <CardTitle className="text-xl font-bold text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                        {agent.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10 pt-0">
                      <CardDescription className="text-gray-600 leading-relaxed text-base">
                        {agent.description}
                      </CardDescription>
                    </CardContent>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-100/50 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500"></div>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* What You Can Achieve Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 animate-fade-in">
              What You Can Achieve
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20"
                >
                  <div className="text-4xl md:text-5xl font-bold text-white mb-4 group-hover:text-yellow-300 transition-colors duration-300">
                    {achievement.metric}
                  </div>
                  <p className="text-gray-200 leading-relaxed">
                    {achievement.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-3xl p-8 md:p-12 shadow-xl">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                  Case Study: Fashion Retail Giant
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
              </div>
              
              <div className="grid lg:grid-cols-3 gap-8 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-red-600 mb-3">Challenge</h3>
                  <p className="text-gray-700">
                    High customer support volumes and excess inventory leading to eroded margins.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-blue-600 mb-3">Solution</h3>
                  <p className="text-gray-700">
                    Honest AI deployed Customer Service AI and Inventory Optimizer integrated with Shopify and in-store POS systems.
                  </p>
                </div>
                
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <h3 className="text-xl font-bold text-green-600 mb-3">Results</h3>
                  <div className="space-y-3">
                    {caseStudyResults.map((result, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-semibold text-green-700">{result.metric}</span>
                        <span className="text-gray-600 text-sm">{result.description}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Honest AI Section */}
      <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">
              Why Honest AI for Retail?
            </h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div 
                  key={index}
                  className="group bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105 border border-white/20"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full group-hover:scale-150 transition-transform duration-300"></div>
                    <p className="text-gray-200 text-lg font-medium group-hover:text-white transition-colors duration-300">
                      {benefit}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              Ready to unlock next-gen retail operations with AI?
            </h2>
            <a href="https://outlook.office365.com/book/BookaMeetingwithanExpert@satincorp.com/" target="_blank" rel="noopener noreferrer" className="inline-block group">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-110 hover:shadow-2xl transform">
                <Zap className="h-5 w-5 mr-2" />
                <span className="relative z-10">Book a Strategy Call</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Retail;
