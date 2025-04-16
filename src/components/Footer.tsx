
import { Mail, Phone, MapPin } from 'lucide-react';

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
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Team</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">AI Agents</a></li>
                <li><a href="#process" className="text-muted-foreground hover:text-primary transition-colors">Development Process</a></li>
                <li><a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</a></li>
                <li><a href="#government" className="text-muted-foreground hover:text-primary transition-colors">Government Solutions</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Security</a></li>
                <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</a></li>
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
