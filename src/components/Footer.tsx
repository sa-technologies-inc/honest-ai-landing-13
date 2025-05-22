
import { Mail, Phone, MapPin, Instagram, Linkedin, ArrowUp } from 'lucide-react';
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
  
  return (
    <footer className="bg-background py-12 border-t border-border relative">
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
            <Link to="/" className="text-4xl font-display font-bold text-foreground tracking-tighter mb-4 inline-block group">
              honest<span className="text-primary group-hover:scale-105 transition-transform inline-block">AI</span>
            </Link>
            <p className="text-muted-foreground mb-4">
              Custom AI agent development with a 4-week delivery guarantee. No hype, just results.
            </p>
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/honestaibysatlabs/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110" aria-label="Instagram">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/company/honest-aiagents/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div className="animate-fade-in" style={{ animationDelay: "100ms" }}>
              <h3 className="font-semibold mb-4 text-foreground">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "hero")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">4-Week Delivery</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Enterprise Grade</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Custom Solutions</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "hero")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">No-BS Approach</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
              <h3 className="font-semibold mb-4 text-foreground">Why Choose Us</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Custom AI Agents</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">4-Week Development</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Enterprise-Grade Security</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Practical Generative AI</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Document Automation</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "services")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Conversational Interfaces</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "300ms" }}>
              <h3 className="font-semibold mb-4 text-foreground">Our Process</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">AI Consultation & Use Case Discovery</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Custom AI Design & Integration Planning</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">AI Agent Development</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "process")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Delivery, Launch & Support</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "400ms" }}>
              <h3 className="font-semibold mb-4 text-foreground">Resources</h3>
              <ul className="space-y-2">
                <li><Link to="/blogs" className="text-muted-foreground hover:text-primary transition-colors hover-underline">Blogs</Link></li>
                <li><Link to="/partnerships" className="text-muted-foreground hover:text-primary transition-colors hover-underline">Partner Program</Link></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "500ms" }}>
              <h3 className="font-semibold mb-4 text-foreground">Govt. Solutions</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={(e) => handleSectionLink(e, "government")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">FedRAMP-Compliant AI Systems</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "government")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">AI for Data Processing Automation</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "government")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">Citizen-Facing AI Chatbots</a></li>
                <li><a href="#" onClick={(e) => handleSectionLink(e, "government")} className="text-muted-foreground hover:text-primary transition-colors hover-underline">End-to-End AI Risk Management</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} honestAI. All rights reserved.
          </p>
          
          <div className="mt-4 md:mt-0 flex gap-4 text-sm text-muted-foreground">
            <a href="mailto:info@honestai.com" className="flex items-center gap-1 hover:text-primary transition-colors group">
              <Mail className="h-4 w-4 group-hover:scale-110 transition-transform" /> info@honestai.com
            </a>
            <a href="tel:+14084955822" className="flex items-center gap-1 hover:text-primary transition-colors group">
              <Phone className="h-4 w-4 group-hover:scale-110 transition-transform" /> (408) 495-5822
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
