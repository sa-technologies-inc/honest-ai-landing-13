
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock } from 'lucide-react';

const CaseStudiesGrid = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const industries = [
    'All',
    'Financial Services',
    'Manufacturing',
    'Retail'
  ];

  const caseStudies = [
    {
      id: 'financial-advisory-gen-ai',
      title: 'Transforming Financial Advisory Workflows with Gen AI',
      industry: 'Financial Services',
      excerpt: 'How we helped a prominent financial institution automate documentation processes and reduce processing time by 90%.',
      image: '/lovable-uploads/photo-1581091226825-a6a2a5aee158',
      metrics: [
        { label: 'Time Saved', value: '90%' },
        { label: 'Accuracy Rate', value: '99.9%' },
        { label: 'ROI Increase', value: '300%' }
      ],
      tags: ['AI Automation', 'Document Processing', 'Financial Services'],
      readTime: '8 min read',
      path: '/case-studies/financial-advisory-gen-ai'
    },
    {
      id: 'insurance-claims-automation',
      title: 'Can AI Eliminate Manual Processing for Insurance Claims?',
      industry: 'Financial Services',
      excerpt: 'Revolutionizing insurance claims processing with AI-powered document verification and real-time automation.',
      image: '/lovable-uploads/photo-1518770660439-4636190af475',
      metrics: [
        { label: 'Processing Speed', value: 'Real-time' },
        { label: 'Extraction Accuracy', value: '95%+' },
        { label: 'Cost Reduction', value: '50%' }
      ],
      tags: ['Claims Processing', 'Document AI', 'Insurance'],
      readTime: '7 min read',
      path: '/case-studies/insurance-claims-automation'
    },
    {
      id: 'virtual-assistant-banking',
      title: 'Transforming Customer Engagement with a Virtual Assistant',
      industry: 'Financial Services',
      excerpt: 'Building an AI-powered virtual assistant that achieved 98% accuracy, handled 1.4M+ queries annually and slashed costs by half.',
      image: '/lovable-uploads/photo-1486312338219-ce68d2c6f44d',
      metrics: [
        { label: 'Answer Accuracy', value: '98%' },
        { label: 'Annual Queries', value: '1.4M+' },
        { label: 'Cost Savings', value: '50%' }
      ],
      tags: ['Conversational AI', 'Virtual Assistant', 'Banking'],
      readTime: '6 min read',
      path: '/case-studies/virtual-assistant-banking'
    },
    {
      id: 'manufacturing-data-integration',
      title: 'Bridging IT and OT Data in Manufacturing with AI-Powered Integration',
      industry: 'Manufacturing',
      excerpt: 'Enabling unified visibility across factory and enterprise by integrating operational technology with information systems.',
      image: '/lovable-uploads/photo-1531297484001-80022131f5a1',
      metrics: [
        { label: 'System Integration', value: '100%' },
        { label: 'Real-time Processing', value: '24/7' },
        { label: 'Efficiency Gain', value: '35%' }
      ],
      tags: ['Data Integration', 'Manufacturing', 'Predictive Analytics'],
      readTime: '9 min read',
      path: '/case-studies/manufacturing-data-integration'
    }
  ];

  const filteredCaseStudies = activeFilter === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.industry === activeFilter);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Explore Our Case Studies
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Discover how we've helped businesses transform with honest AI solutions that deliver real, measurable results.
          </p>
        </div>

        {/* Industry Filter Tags */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {industries.map((industry) => (
            <button
              key={industry}
              onClick={() => setActiveFilter(industry)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                activeFilter === industry
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {industry}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredCaseStudies.map((study, index) => (
            <Card 
              key={study.id} 
              className={`group relative overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] flex flex-col ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Image Section */}
              <div className="relative h-48 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform scale-100 transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url('${study.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent"></div>
                
                {/* Industry Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-blue-600 text-white border-0 hover:bg-blue-700 transition-colors">
                    {study.industry}
                  </Badge>
                </div>
                
                {/* Read Time */}
                <div className="absolute bottom-4 right-4 text-white/90 text-sm flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {study.readTime}
                </div>
              </div>
              
              <CardContent className="p-6 flex-1 flex flex-col">
                {/* Title */}
                <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {study.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-1">
                  {study.excerpt}
                </p>
                
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {study.metrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className="text-lg font-bold text-blue-600">{metric.value}</div>
                      <div className="text-xs text-slate-500 leading-tight">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* CTA - Fixed positioning */}
                <div className="mt-auto">
                  <Link 
                    to={study.path}
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors group/link"
                  >
                    Read Case Study
                    <ArrowRight className="h-4 w-4 ml-1 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesGrid;
