
import { Link } from 'react-router-dom';

const Sitemap = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Site Map</h2>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">
            {/* Main Pages */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Main Pages</h3>
              <ul className="space-y-2">
                <li><Link to="/" className="text-blue-600 hover:text-blue-800">Home</Link></li>
                <li><Link to="/solutions" className="text-blue-600 hover:text-blue-800">Solutions</Link></li>
                <li><Link to="/case-studies" className="text-blue-600 hover:text-blue-800">Case Studies</Link></li>
                <li><Link to="/blogs" className="text-blue-600 hover:text-blue-800">Blog</Link></li>
                <li><Link to="/teams" className="text-blue-600 hover:text-blue-800">Teams</Link></li>
                <li><Link to="/partnerships" className="text-blue-600 hover:text-blue-800">Partnerships</Link></li>
                <li><Link to="/contact" className="text-blue-600 hover:text-blue-800">Contact</Link></li>
              </ul>
            </div>

            {/* Industries */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Industries</h3>
              <ul className="space-y-2">
                <li><Link to="/industries/retail" className="text-blue-600 hover:text-blue-800">Retail</Link></li>
                <li><Link to="/industries/banking" className="text-blue-600 hover:text-blue-800">Banking</Link></li>
                <li><Link to="/industries/insurance" className="text-blue-600 hover:text-blue-800">Insurance</Link></li>
                <li><Link to="/industries/manufacturing" className="text-blue-600 hover:text-blue-800">Manufacturing</Link></li>
                <li><Link to="/industries/government" className="text-blue-600 hover:text-blue-800">Government</Link></li>
                <li><Link to="/industries/pharmaceuticals" className="text-blue-600 hover:text-blue-800">Pharmaceuticals</Link></li>
              </ul>
            </div>

            {/* Case Studies */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Case Studies</h3>
              <ul className="space-y-2">
                <li><Link to="/case-studies/insurance-claims-automation" className="text-blue-600 hover:text-blue-800">Insurance Claims Automation</Link></li>
                <li><Link to="/case-studies/virtual-assistant-banking" className="text-blue-600 hover:text-blue-800">Virtual Assistant Banking</Link></li>
                <li><Link to="/case-studies/manufacturing-data-integration" className="text-blue-600 hover:text-blue-800">Manufacturing Data Integration</Link></li>
                <li><Link to="/case-studies/retail-mlops-platform" className="text-blue-600 hover:text-blue-800">Retail MLOps Platform</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link to="/dashboard" className="text-blue-600 hover:text-blue-800">Dashboard</Link></li>
                <li><Link to="/login" className="text-blue-600 hover:text-blue-800">Login</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
