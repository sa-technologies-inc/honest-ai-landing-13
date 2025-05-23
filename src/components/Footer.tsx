
import { Mail, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  
  useEffect(() => {
    const checkScrollPosition = () => {
      if (window.scrollY > 500) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', checkScrollPosition);
    return () => window.removeEventListener('scroll', checkScrollPosition);
  }, []);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  const handleSectionLink = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    
    // If we're on the homepage, scroll to the section
    if (location.pathname === '/') {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // If we're on another page, navigate to homepage with the section ID
      navigate('/', { state: { scrollToId: sectionId } });
    }
  };
  
  // Handle navigation to page hero sections
  const handlePageHeroLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string, heroId: string) => {
    e.preventDefault();
    
    // If we're already on the target page, just scroll to hero
    if (location.pathname === path) {
      const heroElement = document.getElementById(heroId);
      if (heroElement) {
        heroElement.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to the page with instruction to scroll to hero
      navigate(path, { state: { scrollToId: heroId } });
    }
  };
  
  return (
    <footer className="bg-[#051836] py-12 border-t border-border/20 relative">
      {showScrollTop && (
        <button 
          onClick={scrollToTop} 
          className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-white shadow-md hover:bg-primary/90 transition-all hover:scale-110 z-40" 
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </button>
      )}
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="md:w-1/3">
            <Link to="/" className="text-4xl font-display font-bold text-white tracking-tighter mb-4 inline-block group">
              honest<span className="text-primary group-hover:scale-105 transition-transform inline-block">AI</span>
            </Link>
            <p className="text-gray-300 mb-4">
              Custom AI agent development with a 4-week delivery guarantee. No hype, just results.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/honestaibysatlabs/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="Instagram">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/company/honest-aiagents/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://api.whatsapp.com/send/?phone=917058644492&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="WhatsApp">
                {/* WhatsApp SVG icon */}
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"></path>
                  <path d="M9 10a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H9Z"></path>
                </svg>
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
              <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "hero")} className="text-gray-300 hover:text-primary transition-colors hover-underline">4-Week Delivery</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Enterprise Grade</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Custom Solutions</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "hero")} className="text-gray-300 hover:text-primary transition-colors hover-underline">No-BS Approach</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
              <h3 className="font-semibold mb-4 text-white">Why Choose Us</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Custom AI Agents</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">4-Week Development</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Enterprise-Grade Security</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Practical Generative AI</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Document Automation</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Conversational Interfaces</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
              <h3 className="font-semibold mb-4 text-white">Our Process</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-gray-300 hover:text-primary transition-colors hover-underline">AI Consultation & Use Case Discovery</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Custom AI Design & Integration Planning</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-gray-300 hover:text-primary transition-colors hover-underline">AI Agent Development</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Delivery, Launch & Support</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "400ms" }}>
              <h3 className="font-semibold mb-4 text-white">Resources</h3>
              <ul className="space-y-2">
                <li><a href="/blogs" onClick={(e) => handlePageHeroLink(e, "/blogs", "blogs-hero")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Blogs</a></li>
                <li><a href="/partnerships" onClick={(e) => handlePageHeroLink(e, "/partnerships", "partnerships-hero")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Partner Program</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "ceo-corner")} className="text-gray-300 hover:text-primary transition-colors hover-underline">CEO Corner</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border/20 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-300">
            © {currentYear} honestAI. All rights reserved.
          </p>
          
          <div className="mt-4 md:mt-0 flex flex-wrap gap-4 text-sm text-gray-300">
            <a href="mailto:info@honestai.com" className="flex items-center gap-1 hover:text-primary transition-colors group">
              <Mail className="h-4 w-4 group-hover:scale-110 transition-transform" /> info@honestai.com
            </a>
            <a href="https://api.whatsapp.com/send/?phone=917058644492&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-primary transition-colors group">
              {/* WhatsApp SVG icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4 group-hover:scale-110 transition-transform">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"></path>
                <path d="M9 10a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1H9Z"></path>
              </svg>
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
