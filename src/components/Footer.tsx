
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();
  
  return (
    <footer className="bg-[#051836] text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="text-3xl font-display font-bold tracking-tighter inline-flex items-center">
              honest<span className="text-primary">AI</span>
            </Link>
            <p className="text-sm max-w-xs text-gray-300">
              Custom AI agent development with a 4-week delivery guarantee. No hype, just results.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-primary transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Links */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-bold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><a href="#services" className="text-gray-300 hover:text-primary transition-colors text-sm">Custom AI Agents</a></li>
                <li><a href="#government" className="text-gray-300 hover:text-primary transition-colors text-sm">Government Solutions</a></li>
                <li><a href="#process" className="text-gray-300 hover:text-primary transition-colors text-sm">Development Process</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-bold mb-4">Company</h3>
              <ul className="space-y-2">
                <li>
                  <Link 
                    to="/partnerships" 
                    state={{ scrollToId: "partnerships-hero" }}
                    className="text-gray-300 hover:text-primary transition-colors text-sm"
                  >
                    Partner Program
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/blogs" 
                    state={{ scrollToId: "blogs-hero" }}
                    className="text-gray-300 hover:text-primary transition-colors text-sm"
                  >
                    Blog
                  </Link>
                </li>
                <li><a href="#contact" className="text-gray-300 hover:text-primary transition-colors text-sm">Contact</a></li>
              </ul>
            </div>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <a href="mailto:info@honestai.com" className="flex items-center text-gray-300 hover:text-primary transition-colors text-sm mb-2">
              <Mail className="h-4 w-4 mr-2" />
              info@honestai.com
            </a>
            <p className="text-sm text-gray-300 mt-4">
              123 AI Plaza, Suite 456<br />
              San Francisco, CA 94105
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-10 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-gray-400">
              &copy; {year} honestAI. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 sm:mt-0">
              <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="text-sm text-gray-400 hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
