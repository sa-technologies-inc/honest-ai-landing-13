import { ArrowLeft, CheckCircle, TrendingUp, Users, Target, Zap, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";

const HealthcareKnowledgeDetail = () => {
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
            <Badge className="bg-red-100 text-red-800 px-4 py-2 text-sm font-medium">
              Healthcare Technology
            </Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Boosting Knowledge Access and Engineering Productivity with AI Agents
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Improving operational efficiency for one of the largest healthcare information networks with AI-powered knowledge access and developer productivity tools.
          </p>
        </div>

        {/* Hero Image */}
        <div className="mb-16">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80" 
              alt="Healthcare AI Implementation" 
              className="w-full h-96 object-cover"
            />
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-blue-600 mb-2">75%</div>
            <div className="text-gray-600">Improvement in code review efficiency</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-green-600 mb-2">63%</div>
            <div className="text-gray-600">Reduction in documentation search time</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-purple-600 mb-2">47%</div>
            <div className="text-gray-600">Acceleration in decision-making</div>
          </div>
          <div className="text-center p-6 bg-white rounded-xl shadow-lg">
            <div className="text-3xl font-bold text-orange-600 mb-2">39%</div>
            <div className="text-gray-600">Decrease in SME dependency</div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Background Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
              <Heart className="h-8 w-8 mr-3 text-red-600" />
              Background
            </h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 leading-relaxed mb-4">
                One of the largest healthcare information networks in the United States sought to improve operational efficiency across its engineering and support teams. With over 11 billion healthcare transactions processed annually, the company needed faster access to internal documentation and technical knowledge spread across multiple enterprise systems.
              </p>
              <p className="text-gray-700 leading-relaxed">
                As part of a broader cloud modernization and AI automation initiative, the organization looked to enhance information retrieval and accelerate developer productivity—without compromising compliance standards or data governance in a highly regulated healthcare environment.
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
                The company's internal teams faced growing friction due to:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Dispersed documentation across tools like Confluence, GitLab, and legacy portals
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Inefficient search requiring manual reading of long documents and threads
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Dependency on institutional knowledge held by select individuals
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-2">•</span>
                  Bottlenecks in collaborative coding and code review processes
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                The result was reduced velocity in development cycles, slower onboarding of new contributors, and delayed decision-making due to inaccessible knowledge.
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
                We implemented a suite of custom enterprise AI agents tailored for:
              </p>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Contextual knowledge search:</strong> An LLM-powered agent that indexes unstructured documentation and code repositories to surface the most relevant answers via conversational prompts
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Developer assistance:</strong> A code-aware agent that supports review, summarization, and standards enforcement for pull requests and commits
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <div>
                    <strong>Compliance-safe retrieval:</strong> A secure, role-based AI interface that ensures sensitive content is only surfaced to authorized users, maintaining HIPAA-aligned access policies
                  </div>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                The agents were deployed across engineering and support functions, providing natural language access to technical, procedural, and regulatory information through a centralized AI interface.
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
                Within months of implementation, the AI agents delivered measurable improvements across key areas:
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>75% improvement in code review efficiency</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>63% reduction in time spent searching internal documentation</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>58% increase in team participation in knowledge-sharing processes</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>47% acceleration in decision-making for cross-functional projects</strong>
                </li>
                <li className="flex items-start">
                  <TrendingUp className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <strong>39% decrease in dependency on senior SMEs for repeat information requests</strong>
                </li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                These improvements enabled faster development cycles, improved self-service adoption among teams, and significantly enhanced operational productivity—while meeting the stringent compliance requirements of the healthcare sector.
              </p>
            </div>
          </section>

          {/* Call to Action */}
          <section className="text-center bg-gray-50 p-8 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Accelerate Your Team's Productivity?</h3>
            <p className="text-gray-600 mb-6">
              See how custom AI agents can enhance knowledge access and engineering efficiency in your organization.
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

export default HealthcareKnowledgeDetail;