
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
        element.scrollIntoView({
          behavior: 'smooth'
        });
      }
    } else {
      // If we're on another page, navigate to homepage with the section ID
      navigate('/', {
        state: {
          scrollToId: sectionId
        }
      });
    }
  };

  // Handle navigation to partnerships page with proper scrolling
  const handlePartnershipsLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // If we're already on the partnerships page, just scroll to top
    if (location.pathname === '/partnerships') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    } else {
      // Navigate to the partnerships page - it will handle scrolling to top automatically
      navigate('/partnerships');
    }
  };

  // Handle navigation to page hero sections
  const handlePageHeroLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string, heroId: string) => {
    e.preventDefault();

    // If we're already on the target page, just scroll to hero
    if (location.pathname === path) {
      const heroElement = document.getElementById(heroId);
      if (heroElement) {
        heroElement.scrollIntoView({
          behavior: 'smooth'
        });
      }
    } else {
      // Navigate to the page with instruction to scroll to hero
      navigate(path, {
        state: {
          scrollToId: heroId
        }
      });
    }
  };

  // Handle navigation to industry pages - Fixed to properly navigate to top
  const handleIndustryLink = (e: React.MouseEvent<HTMLAnchorElement>, industryPath: string) => {
    e.preventDefault();

    // Navigate to the industry page and ensure it scrolls to top
    navigate(industryPath);

    // Add a small delay to ensure navigation is complete, then scroll to top
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }, 100);
  };
  return <footer className="bg-[#051836] py-12 border-t border-border/20 relative">
      {showScrollTop && <button onClick={scrollToTop} className="fixed bottom-8 right-8 p-3 rounded-full bg-primary text-white shadow-md hover:bg-primary/90 transition-all hover:scale-110 z-40" aria-label="Scroll to top">
          <ArrowUp size={20} />
        </button>}
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="md:w-1/3">
            <Link to="/" className="text-4xl font-display font-bold text-white tracking-tighter mb-4 inline-block group">
              honest<span className="text-primary group-hover:scale-105 transition-transform inline-block">AI</span>
            </Link>
            <p className="text-gray-300 mb-4">Custom AI agent development with delivery guaranteed in weeks. No hype, just results.</p>
            <div className="flex space-x-4 mt-4">
              <a href="https://www.instagram.com/honestai.us/profilecard/?igsh=OGV4eTQ0YnBkN201" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="Instagram">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="https://www.linkedin.com/company/honest-aiagents/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://api.whatsapp.com/send/?phone=917058188896&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="WhatsApp">
                <img src="/lovable-uploads/80687013-2006-484e-bcf6-d6a09458a1d6.png" alt="WhatsApp" className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-8">
            <div className="animate-fade-in" style={{
            animationDelay: "100ms"
          }}>
              <h3 className="font-semibold mb-4 text-white">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Why Choose Us</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "process")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Our Method</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "ceo-corner")} className="text-gray-300 hover:text-primary transition-colors hover-underline">CEO Corner</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "testimonials")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Client Feedback</a></li>
                <li><a href="#" onClick={e => handlePageHeroLink(e, "/solutions", "solutions-hero")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Our Solutions</a></li>
                <li><Link to="/contact" className="text-gray-300 hover:text-primary transition-colors hover-underline">Contact Us</Link></li>
                <li><Link to="/login" className="text-gray-300 hover:text-primary transition-colors hover-underline">Client Login</Link></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{
            animationDelay: "200ms"
          }}>
              <h3 className="font-semibold mb-4 text-white">Why Choose Us</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Custom AI Agents</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Delivery in Weeks</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Enterprise-Grade Security</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Practical Generative AI</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Document Automation</a></li>
                <li><a href="#" onClick={e => handleSectionLink(e, "services")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Conversational Interfaces</a></li>
              </ul>
            </div>

            <div className="animate-fade-in" style={{
            animationDelay: "250ms"
          }}>
              <h3 className="font-semibold mb-4 text-white">Industries</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={e => handleIndustryLink(e, "/industries/retail")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Retail</a></li>
                <li><a href="#" onClick={e => handleIndustryLink(e, "/industries/banking")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Banking</a></li>
                <li><a href="#" onClick={e => handleIndustryLink(e, "/industries/insurance")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Insurance</a></li>
                <li><a href="#" onClick={e => handleIndustryLink(e, "/industries/government")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Government</a></li>
                <li><a href="#" onClick={e => handleIndustryLink(e, "/industries/manufacturing")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Manufacturing</a></li>
                <li><a href="#" onClick={e => handleIndustryLink(e, "/industries/pharmaceuticals")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Pharmaceuticals</a></li>
              </ul>
            </div>
            
            <div className="animate-fade-in" style={{
            animationDelay: "300ms"
          }}>
              <h3 className="font-semibold mb-4 text-white">Resources</h3>
              <ul className="space-y-2">
                <li><a href="/blogs" onClick={e => handlePageHeroLink(e, "/blogs", "blogs-hero")} className="text-gray-300 hover:text-primary transition-colors hover-underline">Blogs</a></li>
                <li><Link to="/case-studies" className="text-gray-300 hover:text-primary transition-colors hover-underline">Case Studies</Link></li>
                <li><Link to="/white-papers" className="text-gray-300 hover:text-primary transition-colors hover-underline">White Papers</Link></li>
              </ul>
              
              {/* Partner Program as a separate heading */}
              <h3 className="font-semibold mb-4 mt-6 text-white">Partner Program</h3>
              <ul className="space-y-2">
                <li><a href="#" onClick={handlePartnershipsLink} className="text-gray-300 hover:text-primary transition-colors hover-underline">Join Our Partnership</a></li>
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
          </div>
        </div>
      </div>
    </footer>;
};

export default Footer;
