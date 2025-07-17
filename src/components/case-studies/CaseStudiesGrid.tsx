
import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { BookOpen, FileText, Code, Rocket, BrainCircuit, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

const CaseStudiesGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndustry, setActiveIndustry] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    setIsVisible(true);
  }, []);

const caseStudies = [
  // Financial services case studies (first 3)
  {
    id: "financial-advisory-gen-ai",
    title: "Transforming Financial Advisory Workflows",
    excerpt: "Automating documentation with generative AI to improve efficiency and compliance.",
    image: "/lovable-uploads/0df20569-7099-4dc8-bc97-555c268143b9.png",
    category: "financial-services",
    readTime: "7 min read",
    tags: ["Financial Services", "GenAI", "Automation"],
    link: "/case-studies/financial-advisory-gen-ai"
  },
  {
    id: "insurance-claims-automation",
    title: "AI-Powered Insurance Claims Processing",
    excerpt: "Transforming claims processing with intelligent automation and fraud detection capabilities.",
    image: "/lovable-uploads/c75d9b5d-7614-422e-b397-052cbd356fa7.png",
    category: "financial-services",
    readTime: "8 min read",
    tags: ["Insurance", "Automation", "AI"],
    link: "/case-studies/insurance-claims-automation"
  },
  {
    id: "virtual-assistant-banking",
    title: "Intelligent Virtual Assistant for Banking",
    excerpt: "Enhancing customer service with AI-powered conversational banking solutions.",
    image: "/lovable-uploads/10caf835-3557-42b4-ad3f-f4a415a8b748.png",
    category: "financial-services",
    readTime: "6 min read",
    tags: ["Banking", "Virtual Assistant", "AI"],
    link: "/case-studies/virtual-assistant-banking"
  },

  // Manufacturing case study (fourth)
  {
    id: "manufacturing-data-integration",
    title: "Bridging IT and OT Data in Manufacturing",
    excerpt: "Enabling unified visibility across the factory and enterprise with AI-powered integration.",
    image: "/lovable-uploads/e222eb16-35ff-4f42-bf12-92d1facd20a0.png",
    category: "manufacturing",
    readTime: "10 min read",
    tags: ["Manufacturing", "Data Integration", "IoT"],
    link: "/case-studies/manufacturing-data-integration"
  },

  // Retail case study (fifth)
  {
    id: "retail-mlops-platform",
    title: "Building a Scalable, Modular MLOps Platform",
    excerpt: "Empowering teams with a flexible, high-impact AI deployment platform for consumer innovation.",
    image: "/lovable-uploads/67f7dcdb-97f5-4666-918f-c379d44c1545.png",
    category: "retail",
    readTime: "12 min read",
    tags: ["Retail", "MLOps", "Platform", "AI"],
    link: "/case-studies/retail-mlops-platform"
  },

  // New case studies
  {
    id: "enterprise-asset-discovery",
    title: "Revolutionizing Enterprise Asset Discovery with Custom AI Agents",
    excerpt: "Transforming content discovery with multimodal AI for a global marketing services provider.",
    image: "/lovable-uploads/fab19b18-46dd-473c-ab81-fb6ee87aa7c1.png",
    category: "marketing",
    readTime: "9 min read",
    tags: ["Marketing", "AI Agents", "Asset Management"],
    link: "/case-studies/enterprise-asset-discovery"
  },
  {
    id: "fintech-market-intelligence",
    title: "Enabling Real-Time Market Intelligence with Custom AI Agents",
    excerpt: "Delivering accurate, real-time sentiment analysis across the cryptocurrency ecosystem.",
    image: "/lovable-uploads/9bf0dff7-f8c9-456f-a888-57638d0ef8b3.png",
    category: "financial-services",
    readTime: "8 min read",
    tags: ["Fintech", "AI", "Market Intelligence"],
    link: "/case-studies/fintech-market-intelligence"
  },
  {
    id: "drug-discovery-automation",
    title: "Accelerating Drug Discovery with AI Agents for Design-Make-Test-Learn Automation",
    excerpt: "Transforming traditional drug discovery using AI-powered design-make-test-learn automation.",
    image: "/lovable-uploads/806308f3-f784-4eff-bdcc-02dc264e9e66.png",
    category: "pharmaceuticals",
    readTime: "12 min read",
    tags: ["Pharmaceuticals", "AI", "Drug Discovery"],
    link: "/case-studies/drug-discovery-automation"
  },

  // Additional new case studies
  {
    id: "automotive-personalization-ai",
    title: "Driving Personalization and Production Efficiency with Generative AI Agents",
    excerpt: "Modernizing luxury automotive customer experience and manufacturing with AI-powered personalization and quality inspection.",
    image: "/lovable-uploads/ef7ff59e-cd03-4079-942c-35af4408b6d6.png",
    category: "automotive",
    readTime: "10 min read",
    tags: ["Automotive", "Personalization", "Manufacturing"],
    link: "/case-studies/automotive-personalization-ai"
  },
  {
    id: "sustainability-utility-intelligence",
    title: "Empowering Global Sustainability with AI Agents for Utility Data Intelligence",
    excerpt: "Accelerating sustainability outcomes through intelligent utility data processing and energy analytics.",
    image: "/lovable-uploads/bbd2bac7-fe94-43ff-b581-180d4ce3d612.png",
    category: "sustainability",
    readTime: "9 min read",
    tags: ["Sustainability", "Energy", "Analytics"],
    link: "/case-studies/sustainability-utility-intelligence"
  },
  {
    id: "healthcare-knowledge-productivity",
    title: "Boosting Knowledge Access and Engineering Productivity with AI Agents",
    excerpt: "Improving operational efficiency for one of the largest healthcare information networks with AI-powered knowledge access.",
    image: "/lovable-uploads/cd6848d1-974e-48f3-a84d-f9da769bb03f.png",
    category: "healthcare",
    readTime: "11 min read",
    tags: ["Healthcare", "Knowledge Management", "Engineering"],
    link: "/case-studies/healthcare-knowledge-productivity"
  },

  // Latest case studies
  {
    id: "sales-enablement-ai",
    title: "Transforming Sales Enablement with Generative AI Agents",
    excerpt: "Empowering revenue teams with AI-powered sales intelligence for faster deal progression and improved team productivity.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&q=80",
    category: "sales",
    readTime: "12 min read",
    tags: ["Sales", "AI Agents", "Revenue Enablement"],
    link: "/case-studies/sales-enablement-ai"
  },
  {
    id: "digital-healthcare-ai",
    title: "Scaling Smarter Healthcare with Generative AI Agents",
    excerpt: "Transforming healthcare delivery across India's digital health system with AI-powered clinical support.",
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80",
    category: "healthcare",
    readTime: "11 min read",
    tags: ["Healthcare", "Digital Health", "Clinical Support"],
    link: "/case-studies/digital-healthcare-ai"
  },
  {
    id: "speech-support-ai",
    title: "Enhancing Communication Independence with Generative AI Agents for Speech Support",
    excerpt: "Restoring speech confidence for individuals with neurological communication disorders through AI assistance.",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
    category: "healthcare",
    readTime: "10 min read",
    tags: ["Healthcare", "Speech Therapy", "Communication"],
    link: "/case-studies/speech-support-ai"
  },
  {
    id: "financial-crime-ai",
    title: "Combating Financial Crime with AI Agents for Real-Time Risk Detection",
    excerpt: "Modernizing financial crime detection with intelligent AI systems for enhanced compliance and security.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    category: "fintech",
    readTime: "13 min read",
    tags: ["Fintech", "Financial Crime", "Risk Detection"],
    link: "/case-studies/financial-crime-ai"
  }
];

  const industries = [
    { id: 'all', name: 'All Industries', icon: BrainCircuit },
    { id: 'financial-services', name: 'Financial Services', icon: FileText },
    { id: 'manufacturing', name: 'Manufacturing', icon: Code },
    { id: 'retail', name: 'Retail', icon: ShoppingBag },
    { id: 'marketing', name: 'Marketing', icon: BrainCircuit },
    { id: 'pharmaceuticals', name: 'Pharmaceuticals', icon: FileText },
    { id: 'automotive', name: 'Automotive', icon: Code },
    { id: 'sustainability', name: 'Sustainability', icon: FileText },
    { id: 'healthcare', name: 'Healthcare', icon: FileText }
  ];

  const categoryIcons: { [key: string]: any } = {
    "financial-services": FileText,
    manufacturing: Code,
    retail: ShoppingBag,
    marketing: BrainCircuit,
    pharmaceuticals: FileText,
    automotive: Code,
    sustainability: FileText,
    healthcare: FileText,
  };

  const filteredCaseStudies = activeIndustry === 'all' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === activeIndustry);

  // Calculate pagination
  const totalPages = Math.ceil(filteredCaseStudies.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCaseStudies = filteredCaseStudies.slice(startIndex, endIndex);

  // Reset to page 1 when industry filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeIndustry]);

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

        {/* Industry Filter Bar - Improved for mobile */}
        <div className="flex justify-center mb-12">
          <div className="bg-gray-100 rounded-lg p-2 flex flex-wrap gap-2 max-w-4xl w-full md:w-auto overflow-x-auto">
            {industries.map((industry) => {
              const IconComponent = industry.icon;
              const isActive = activeIndustry === industry.id;
              return (
                <Button
                  key={industry.id}
                  onClick={() => setActiveIndustry(industry.id)}
                  variant={isActive ? "default" : "ghost"}
                  className={`flex items-center gap-1 md:gap-2 px-2 md:px-4 py-2 rounded-md transition-all duration-200 text-xs md:text-sm flex-shrink-0 ${
                    isActive 
                      ? 'bg-blue-600 text-white shadow-md' 
                      : 'bg-transparent text-gray-600 hover:bg-white hover:text-blue-600'
                  }`}
                >
                  <IconComponent className="h-3 w-3 md:h-4 md:w-4" />
                  <span className="font-medium whitespace-nowrap">{industry.name}</span>
                </Button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentCaseStudies.map((study) => {
            const IconComponent = categoryIcons[study.category] || BrainCircuit;
            return (
              <Card
                key={study.id}
                className={`bg-white shadow-md rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 flex flex-col h-full ${
                  isVisible ? "animate-fade-in" : "opacity-0"
                }`}
              >
                <div className="w-full h-52 overflow-hidden">
                  <img
                    src={study.image}
                    alt={`Case study image: ${study.title} - ${study.excerpt}`}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <CardContent className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-3">
                    <Badge className="bg-blue-50 text-blue-500 border-0 rounded-full px-3 py-1 text-sm font-medium">
                      <IconComponent className="h-4 w-4 mr-1" />
                      {study.category.replace('-', ' ')}
                    </Badge>
                    <span className="text-gray-500 text-sm">{study.readTime}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {study.title}
                  </h3>
                  <p className="text-gray-600 mb-4 flex-grow">{study.excerpt}</p>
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
                  <div className="mt-auto">
                    <Link to={study.link}>
                      <span className="inline-block text-blue-500 hover:text-blue-700 font-medium transition-colors duration-200">
                        Read More &rarr;
                      </span>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center mt-12">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1) setCurrentPage(currentPage - 1);
                    }}
                    className={currentPage <= 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
                
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setCurrentPage(page);
                      }}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                
                <PaginationItem>
                  <PaginationNext 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                    }}
                    className={currentPage >= totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}

        {/* Show message when no case studies match the filter */}
        {filteredCaseStudies.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              No case studies found for the selected industry.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
