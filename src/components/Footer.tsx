
import { Mail, Phone, MapPin, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="md:w-1/3">
            <a href="#" className="text-2xl font-display font-bold text-foreground tracking-tighter mb-4 inline-block">
              honest<span className="text-primary">AI</span>
            </a>
            <p className="text-muted-foreground mb-4">
              Custom AI agent development with a 4-week delivery guarantee. No hype, just results.
            </p>
            <div className="flex space-x-4 mt-4">
              <a 
                href="https://www.instagram.com/honestaibysatlabs/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/company/honest-aiagents/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">4-Week Delivery</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Enterprise Grade</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Custom Solutions</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">No-BS Approach</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Why Choose Us</h3>
              <ul className="space-y-2">
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Custom AI Agents</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">4-Week Development</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Enterprise-Grade Security</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Practical Generative AI</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Document Automation</a></li>
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Conversational Interfaces</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Our Process</h3>
              <ul className="space-y-2">
                <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">AI Consultation & Use Case Discovery</a></li>
                <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">Custom AI Design & Integration Planning</a></li>
                <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">AI Agent Development</a></li>
                <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">Delivery, Launch & Support</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2">
                <li><Link to="/blogs" className="text-muted-foreground hover:text-primary transition-colors">Blogs</Link></li>
                <li><Link to="/partnerships" className="text-muted-foreground hover:text-primary transition-colors">Partnerships</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Govt. Solutions</h3>
              <ul className="space-y-2">
                <li><a href="#government" className="text-muted-foreground hover:text-primary transition-colors">FedRAMP-Compliant AI Systems</a></li>
                <li><a href="#government" className="text-muted-foreground hover:text-primary transition-colors">AI for Data Processing Automation</a></li>
                <li><a href="#government" className="text-muted-foreground hover:text-primary transition-colors">Citizen-Facing AI Chatbots</a></li>
                <li><a href="#government" className="text-muted-foreground hover:text-primary transition-colors">End-to-End AI Risk Management</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} honestAI. All rights reserved.
          </p>
          
          <div className="mt-4 md:mt-0 flex gap-4 text-sm text-muted-foreground">
            <a href="mailto:info@honestai.com" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Mail className="h-4 w-4" /> info@honestai.com
            </a>
            <a href="tel:+14084955822" className="flex items-center gap-1 hover:text-primary transition-colors">
              <Phone className="h-4 w-4" /> (408) 495-5822
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
