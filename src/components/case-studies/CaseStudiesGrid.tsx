import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock, TrendingUp } from 'lucide-react';

const CaseStudiesGrid = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const caseStudies = [
    {
      id: 'financial-advisory-gen-ai',
      title: 'Transforming Financial Advisory Workflows with Gen AI',
      industry: 'Financial Services',
      excerpt: 'How we helped a prominent financial institution automate documentation processes and reduce processing time by 90%.',
      image: '/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png',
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
      industry: 'Insurance Technology',
      excerpt: 'Revolutionizing insurance claims processing with AI-powered document verification and real-time automation.',
      image: '/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png',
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
      industry: 'Digital Banking',
      excerpt: 'Building an AI-powered virtual assistant that achieved 98% accuracy and handled 1.4M+ queries annually.',
      image: '/lovable-uploads/5343d4e5-77a6-4c6b-8c60-8b57bb199345.png',
      metrics: [
        { label: 'Answer Accuracy', value: '98%' },
        { label: 'Annual Queries', value: '1.4M+' },
        { label: 'Cost Savings', value: '50%' }
      ],
      tags: ['Conversational AI', 'Virtual Assistant', 'Banking'],
      readTime: '6 min read',
      path: '/case-studies/virtual-assistant-banking'
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Explore Our Case Studies
          </h2>
          <p className="text-lg text-slate-600">
            Discover how we've helped businesses transform with honest AI solutions.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study) => (
            <Card key={study.id} className={`group relative overflow-hidden bg-white border border-slate-200 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 transform hover:scale-[1.02] ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
              {/* Image Overlay */}
              <div className="relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transform scale-100 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${study.image}')` }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-800/50 to-slate-900/80"></div>
              </div>
              
              <CardContent className="relative p-6 flex flex-col h-full">
                {/* Meta Info */}
                <div className="mb-4">
                  <Badge className="bg-blue-500/20 text-blue-200 border-blue-400/30 hover:bg-blue-500/30 transition-colors cursor-pointer">
                    {study.industry}
                  </Badge>
                </div>
                
                {/* Title and Excerpt */}
                <h3 className="text-xl font-semibold text-white mb-2 mt-auto">
                  {study.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  {study.excerpt}
                </p>
                
                {/* Metrics */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {study.metrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className="text-lg font-bold text-blue-300">{metric.value}</div>
                      <div className="text-xs text-slate-400">{metric.label}</div>
                    </div>
                  ))}
                </div>

                {/* Read Time and CTA */}
                <div className="flex items-center justify-between mt-auto">
                  <div className="text-xs text-slate-400">
                    <Clock className="inline-block h-3 w-3 mr-1 align-middle" />
                    {study.readTime}
                  </div>
                  <Link to={study.path}>
                    <ArrowRight className="h-4 w-4 text-blue-300 group-hover:text-blue-400 transition-colors duration-300" />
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
