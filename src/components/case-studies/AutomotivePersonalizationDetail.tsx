import { ArrowLeft, CheckCircle, TrendingUp, Users, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";

const AutomotivePersonalizationDetail = () => {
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
            <Badge className="bg-blue-100 text-blue-800 px-4 py-2 text-sm font-medium">
              Automotive Industry
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Driving Personalization and Production Efficiency with Generative AI Agents
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Modernizing luxury automotive customer experience and manufacturing with AI-powered personalization and quality inspection.
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&q=80" 
              alt="Automotive AI Implementation" 
              className="w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">20%</div>
            <div className="text-gray-600">Reduction in car configuration time</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">60%</div>
            <div className="text-gray-600">Acceleration in vehicle simulation</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">46%</div>
            <div className="text-gray-600">Improvement in defect detection</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">51%</div>
            <div className="text-gray-600">Increase in personalized recommendations</div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Background Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Target className="h-8 w-8 mr-3 text-blue-600" />
              Background
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                An iconic luxury automotive manufacturer sought to extend its legacy of craftsmanship through digital transformation. Known for precision engineering and elite performance, the company set out to modernize both the customer experience and production workflows using generative AI.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With increasing demand for hyperpersonalized experiences and greater operational agility, the company aimed to deliver intelligent digital touchpoints—from online car configurators to factory floor quality checks—powered by AI.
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
                The organization identified several performance gaps across customer engagement and manufacturing:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Complex product configurations were time-consuming for both customers and dealers.
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Vehicle simulation and prototyping processes relied heavily on manual iteration and physical models.
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Customer support, post-sale documentation, and design iterations required significant human involvement.
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Quality inspection across production stages was resource-intensive and susceptible to human error.
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                The company needed a suite of AI agents capable of enhancing personalization, accelerating design cycles, automating after-sales support, and improving manufacturing precision.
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
                We deployed a fully integrated system of custom generative AI agents tailored to:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Product personalization:</strong> A large language model-driven configurator that dynamically recommends features and trims, leveraging millions of design combinations.
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>After-sales assistance:</strong> Fine-tuned chat agents trained on internal manuals and support data to resolve customer queries and assist technicians in real time.
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Design & prototyping:</strong> AI agents capable of generating and evaluating vehicle body designs from text prompts, reducing dependence on physical prototyping.
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Manufacturing optimization:</strong> Computer vision agents to detect product defects using AI-powered quality inspection pipelines.
                  </div>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                The AI agents were orchestrated using a central interface, allowing engineers, designers, and sales teams to access models via shared APIs for experimentation, deployment, and iteration at scale.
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
                Following implementation, the AI agent ecosystem delivered quantifiable gains across key business areas:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>20% reduction in car configuration time</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>60% acceleration in vehicle simulation and design cycles</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>46% improvement in defect detection accuracy during quality inspection</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>39% reduction in manual ticket handling through AI-based after-sales automation</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>51% increase in personalized feature recommendations per customer session</strong>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                These improvements led to faster decision-making, increased lead conversion, and higher production throughput—all while reinforcing the brand's premium digital experience.
              </p>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center bg-gray-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Transform Your Business?</h3>
            <p className="text-gray-600 mb-6">
              See how custom AI agents can drive efficiency and personalization in your industry.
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

export default AutomotivePersonalizationDetail;