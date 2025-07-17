import { ArrowLeft, CheckCircle, TrendingUp, Users, Target, Zap, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";

const SustainabilityUtilityDetail = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
      <div className="container mx-auto px-6 py-12">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link to="/case-studies" className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Case Studies
          </Link>
        </div>

        {/* Header */}
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <Badge className="bg-green-100 text-green-800 px-4 py-2 text-sm font-medium">
              Sustainability & Energy
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Empowering Global Sustainability with AI Agents for Utility Data Intelligence
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Accelerating sustainability outcomes through intelligent utility data processing and energy analytics for global climate solutions.
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=1200&q=80" 
              alt="Sustainability AI Implementation" 
              className="w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">58%</div>
            <div className="text-gray-600">Increase in data extraction accuracy</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">67%</div>
            <div className="text-gray-600">Reduction in manual processing time</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">73%</div>
            <div className="text-gray-600">Acceleration in report delivery</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">41%</div>
            <div className="text-gray-600">Increase in customer engagement</div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Background Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Leaf className="h-8 w-8 mr-3 text-green-600" />
              Background
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                A multinational climate and energy solutions provider sought to accelerate sustainability outcomes for its commercial and residential customers. With energy regulations tightening and decarbonization goals becoming central to operations, the company introduced an advanced analytics platform to help customers monitor, interpret, and reduce their carbon footprint.
              </p>
              <p className="text-gray-700 leading-relaxed">
                A key capability in this platform was ingesting and interpreting utility data across various countries, formats, and languages—a notoriously fragmented and unstructured data stream that posed significant scaling challenges.
              </p>
            </div>
          </section>

          {/* Challenge Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Zap className="h-8 w-8 mr-3 text-red-600" />
              Challenge
            </h2>
            <div className="bg-red-50 p-6 rounded-xl mb-6">
              <p className="text-gray-700 leading-relaxed mb-4">
                Customers regularly submitted scanned utility bills, invoices, and energy reports, each with unique layouts, languages, and data formats. The core obstacles were:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Difficulty in automating extraction and normalization of regional utility formats
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Manual effort in labeling and entering utility data, creating delays and inconsistencies
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Limited ability to generate personalized energy-saving insights based on consumption patterns
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                The company needed intelligent AI agents to automate ingestion, interpretation, and recommendation—while ensuring scalability across diverse geographies.
              </p>
            </div>
          </section>

          {/* Solution Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <CheckCircle className="h-8 w-8 mr-3 text-green-600" />
              Solution
            </h2>
            <div className="bg-green-50 p-6 rounded-xl">
              <p className="text-gray-700 leading-relaxed mb-4">
                We deployed a suite of custom AI agents designed for multilingual document processing and sustainability analytics:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Document parsing agents</strong> trained on multilingual utility bill structures, capable of extracting consumption metrics, emission factors, and billing periods with high accuracy
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Semantic understanding agents</strong> that convert extracted raw text into structured data using fine-tuned large language models
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Energy recommendation agents</strong> that analyze usage patterns against historical trends, local benchmarks, and predictive models to offer actionable insights for emission reduction
                  </div>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                These agents were embedded into the company's sustainability dashboard, enabling customers to simply upload a utility bill in any supported language and receive real-time insights into energy efficiency and carbon reduction opportunities.
              </p>
            </div>
          </section>

          {/* Results Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <TrendingUp className="h-8 w-8 mr-3 text-blue-600" />
              Results
            </h2>
            <div className="bg-blue-50 p-6 rounded-xl">
              <p className="text-gray-700 leading-relaxed mb-4">
                During early-stage pilots, the custom AI agents delivered measurable performance improvements:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>58% increase in data extraction accuracy from scanned utility documents</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>67% reduction in manual processing time per utility file</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>49% improvement in insight generation precision across multilingual inputs</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>73% acceleration in time-to-delivery for energy reports and recommendations</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>41% increase in customer engagement with sustainability dashboards</strong>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                These improvements laid the foundation for a globally scalable, AI-powered sustainability platform that directly supports clients in achieving their environmental targets.
              </p>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center bg-gray-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Transform Your Sustainability Platform?</h3>
            <p className="text-gray-600 mb-6">
              See how custom AI agents can accelerate your sustainability and environmental impact goals.
            </p>
            <Link to="/contact" className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
              Get Started Today
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityUtilityDetail;