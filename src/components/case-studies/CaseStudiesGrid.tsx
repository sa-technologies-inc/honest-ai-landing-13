
import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, FileText, Code, Rocket, BrainCircuit, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseStudiesGrid = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const caseStudies = [
    // Financial services case studies
    {
      id: "financial-advisory-gen-ai",
      title: "Transforming Financial Advisory Workflows",
      excerpt: "Automating documentation with generative AI to improve efficiency and compliance.",
      image: "/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png",
      category: "financial services",
      readTime: "7 min read",
      tags: ["Financial Services", "GenAI", "Automation"],
      link: "/case-studies/financial-advisory-gen-ai"
    },

    // Healthcare case studies
    {
      id: "insurance-claims-automation",
      title: "AI-Powered Insurance Claims Processing",
      excerpt: "Transforming claims processing with intelligent automation and fraud detection capabilities.",
      image: "/lovable-uploads/88a1c993-cbae-4e22-b941-171e8c2bbbb2.png",
      category: "healthcare",
      readTime: "8 min read",
      tags: ["Healthcare", "Automation", "AI"],
      link: "/case-studies/insurance-claims-automation"
    },
    {
      id: "virtual-assistant-banking",
      title: "Intelligent Virtual Assistant for Banking",
      excerpt: "Enhancing customer service with AI-powered conversational banking solutions.",
      image: "/lovable-uploads/bd18c473-dde7-48f7-9b31-f75003748341.png",
      category: "healthcare",
      readTime: "6 min read",
      tags: ["Banking", "Virtual Assistant", "AI"],
      link: "/case-studies/virtual-assistant-banking"
    },

    // Manufacturing case studies  
    {
      id: "manufacturing-data-integration",
      title: "Bridging IT and OT Data in Manufacturing",
      excerpt: "Enabling unified visibility across the factory and enterprise with AI-powered integration.",
      image: "/lovable-uploads/360c0bac-caee-4412-bdaa-dd3471804225.png",
      category: "manufacturing",
      readTime: "10 min read",
      tags: ["Manufacturing", "Data Integration", "IoT"],
      link: "/case-studies/manufacturing-data-integration"
    },

    // Retail case studies
    {
      id: "retail-mlops-platform",
      title: "Building a Scalable, Modular MLOps Platform",
      excerpt: "Empowering teams with a flexible, high-impact AI deployment platform for consumer innovation.",
      image: "/lovable-uploads/ce793cea-f337-4bde-a52f-4b648eac0ef7.png",
      category: "retail",
      readTime: "12 min read",
      tags: ["Retail", "MLOps", "Platform", "AI"],
      link: "/case-studies/retail-mlops-platform"
    }
  ];

  const categoryIcons: { [key: string]: any } = {
    "financial services": FileText,
    healthcare: BookOpen,
    manufacturing: Code,
    retail: ShoppingBag,
  };

  const industryCategories = [
    { key: "financial services", name: "Financial Services", color: "bg-blue-100 text-blue-700" },
    { key: "healthcare", name: "Healthcare", color: "bg-green-100 text-green-700" },
    { key: "manufacturing", name: "Manufacturing", color: "bg-purple-100 text-purple-700" },
    { key: "retail", name: "Retail", color: "bg-orange-100 text-orange-700" }
  ];

  const getCaseStudiesByCategory = (category: string) => {
    return caseStudies.filter(study => study.category === category);
  };

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Explore Our Case Studies
          </h2>
          <p className="text-gray-600 text-lg">
            Learn how we've helped companies across various industries achieve
            their goals with AI-powered solutions.
          </p>
        </div>

        {/* Industry-wise breakdown */}
        {industryCategories.map((industry, categoryIndex) => {
          const categoryStudies = getCaseStudiesByCategory(industry.key);
          if (categoryStudies.length === 0) return null;

          const IconComponent = categoryIcons[industry.key] || BrainCircuit;

          return (
            <div key={industry.key} className="mb-16">
              {/* Industry Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className={`p-3 rounded-lg ${industry.color}`}>
                  <IconComponent className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{industry.name}</h3>
                <div className="flex-1 h-px bg-gray-200 ml-4"></div>
              </div>

              {/* Case Studies Grid for this industry */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {categoryStudies.map((study, studyIndex) => (
                  <Card
                    key={study.id}
                    className={`bg-white shadow-md rounded-lg overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-xl flex flex-col h-full ${
                      isVisible ? "animate-fade-in" : "opacity-0"
                    }`}
                    style={{ animationDelay: `${(categoryIndex * 200) + (studyIndex * 100)}ms` }}
                  >
                    <img
                      src={study.image}
                      alt={study.title}
                      className="w-full h-52 object-cover"
                    />
                    <CardContent className="p-6 flex flex-col flex-grow">
                      <div className="flex items-center justify-between mb-3">
                        <Badge className={`${industry.color} border-0 rounded-full px-3 py-1 text-sm font-medium`}>
                          <IconComponent className="h-4 w-4 mr-1" />
                          {industry.name}
                        </Badge>
                        <span className="text-gray-500 text-sm">{study.readTime}</span>
                      </div>
                      
                      <h4 className="text-xl font-semibold text-gray-800 mb-2 line-clamp-2">
                        {study.title}
                      </h4>
                      
                      <p className="text-gray-600 mb-4 flex-grow line-clamp-3">{study.excerpt}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {study.tags.map((tag) => (
                          <Badge
                            key={tag}
                            className="bg-gray-100 text-gray-700 border-0 rounded-full px-2 py-0.5 text-xs font-medium"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      
                      {/* Read More button - aligned at bottom */}
                      <div className="mt-auto">
                        <Link to={study.link}>
                          <span className="inline-block text-blue-500 hover:text-blue-700 font-medium transition-colors duration-200">
                            Read More &rarr;
                          </span>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
