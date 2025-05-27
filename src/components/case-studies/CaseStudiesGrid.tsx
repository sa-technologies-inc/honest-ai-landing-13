
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Building2, Zap, TrendingUp, Shield } from 'lucide-react';

const CaseStudiesGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Sample case studies data - you can replace this with real data
  const caseStudies = [
    {
      id: 1,
      title: "AI-Powered Customer Service Automation",
      client: "TechCorp Solutions",
      industry: "Technology",
      category: "Automation",
      image: "/lovable-uploads/864c8952-d9e5-47ad-a312-b43171a05398.png",
      description: "Reduced customer response time by 80% while maintaining 95% satisfaction rates through intelligent chatbot implementation.",
      results: ["80% faster response time", "95% customer satisfaction", "60% cost reduction"],
      timeline: "3 weeks",
      technologies: ["Natural Language Processing", "Machine Learning", "API Integration"]
    },
    {
      id: 2,
      title: "Predictive Analytics for Supply Chain",
      client: "GlobalManufacturing Inc.",
      industry: "Manufacturing",
      category: "Analytics",
      image: "/lovable-uploads/468840ba-1c25-4bd8-832b-4668dbd5e533.png",
      description: "Implemented predictive models that reduced inventory costs by 35% and improved delivery accuracy by 90%.",
      results: ["35% inventory cost reduction", "90% delivery accuracy", "50% waste reduction"],
      timeline: "4 weeks",
      technologies: ["Predictive Modeling", "Data Analytics", "Real-time Processing"]
    },
    {
      id: 3,
      title: "Intelligent Document Processing",
      client: "FinanceFirst Bank",
      industry: "Finance",
      category: "Document Processing",
      image: "/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png",
      description: "Automated loan application processing, reducing approval time from days to minutes with 99.8% accuracy.",
      results: ["95% time reduction", "99.8% accuracy", "70% operational cost savings"],
      timeline: "4 weeks",
      technologies: ["OCR", "Document AI", "Workflow Automation"]
    },
    {
      id: 4,
      title: "Smart Recommendation Engine",
      client: "RetailMax",
      industry: "Retail",
      category: "Recommendations",
      image: "/lovable-uploads/88a1c993-cbae-4e22-b941-171e8c2bbbb2.png",
      description: "Personalized product recommendations increased sales by 45% and customer engagement by 60%.",
      results: ["45% sales increase", "60% engagement boost", "25% customer retention"],
      timeline: "3 weeks",
      technologies: ["Recommendation Systems", "Behavioral Analytics", "A/B Testing"]
    }
  ];

  const categories = ['All', 'Automation', 'Analytics', 'Document Processing', 'Recommendations'];

  const filteredCaseStudies = selectedCategory === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === selectedCategory);

  const getIndustryIcon = (industry: string) => {
    switch (industry) {
      case 'Technology': return Building2;
      case 'Manufacturing': return Zap;
      case 'Finance': return Shield;
      case 'Retail': return TrendingUp;
      default: return Building2;
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Success Stories That Speak Volumes
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
            Explore how we've helped businesses across industries achieve remarkable results with our AI solutions
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`transition-all duration-300 ${
                  selectedCategory === category 
                    ? "bg-primary text-white" 
                    : "hover:bg-primary/10 hover:border-primary"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {filteredCaseStudies.map((study, index) => {
            const IndustryIcon = getIndustryIcon(study.industry);
            
            return (
              <div
                key={study.id}
                className="group bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden animate-fade-in transform transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={study.image} 
                    alt={study.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-slate-800">
                      {study.industry}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      {study.timeline}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <IndustryIcon className="h-6 w-6 text-blue-500 mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                        {study.title}
                      </h3>
                      <p className="text-slate-600 text-sm font-medium">
                        {study.client}
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-600 mb-4 leading-relaxed">
                    {study.description}
                  </p>

                  {/* Key Results */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-800 mb-2">Key Results:</h4>
                    <div className="space-y-1">
                      {study.results.slice(0, 2).map((result, idx) => (
                        <div key={idx} className="text-sm text-green-600 flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          {result}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {study.technologies.slice(0, 2).map((tech, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {study.technologies.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{study.technologies.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Read More Button */}
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-white transition-all duration-300"
                  >
                    <span className="flex items-center gap-2">
                      Read Full Case Study
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="px-8 py-3 hover:bg-primary hover:text-white transition-all duration-300">
            Load More Case Studies
          </Button>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
            Ready to Create Your Success Story?
          </h3>
          <p className="text-lg text-slate-600 mb-6 max-w-2xl mx-auto">
            Join the businesses that have transformed their operations with our honest AI solutions. 
            Let's discuss your project today.
          </p>
          <a href="https://outlook.office.com/bookwithme/user/ca9c5873b47d432993c5ec2306eef937%40satechglobal.us?anonymous" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-3 text-base font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-xl">
              Book Your Consultation
            </Button>
          </a>
        </div>

      </div>
    </section>
  );
};

export default CaseStudiesGrid;
