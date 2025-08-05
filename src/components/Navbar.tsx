
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(false);
  const [isMobileFeaturedAgentsOpen, setIsMobileFeaturedAgentsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Updated navigation handler to ensure it navigates to the hero section
  const handleNavigation = (path: string, sectionId: string) => {
    setIsMobileMenuOpen(false);
    setIsMobileIndustriesOpen(false);
    setIsMobileFeaturedAgentsOpen(false);
    
    if (location.pathname === path) {
      // If we're already on the correct page, just scroll to the section
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to the new page and scroll to section
      navigate(path, { state: { scrollToId: sectionId } });
    }
  };

  // Featured AI Agents data
  const featuredAgents = [
    { title: "AI Due Diligence", url: "/ai-due-diligence" },
    { title: "AI FinServ", url: "/ai-finserv" },
    { title: "AI Voice Agent", url: "/ai-voice-agent" }
  ];

  // Industries data - Updated to include Pharmaceuticals
  const industries = [
    { title: "Retail", url: "/industries/retail" },
    { title: "Banking", url: "/industries/banking" },
    { title: "Insurance", url: "/industries/insurance" },
    { title: "Manufacturing", url: "/industries/manufacturing" },
    { title: "Government", url: "/industries/government" },
    { title: "Pharmaceuticals", url: "/industries/pharmaceuticals" }
  ];

  // Determine whether we're on homepage or another page
  const isHomePage = currentPath === '/';
  
  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12',
      isScrolled 
        ? 'bg-[#051836] shadow-sm' 
        : 'bg-[#051836]'
    )}>
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-4xl font-display font-bold tracking-tighter group text-white">
            honest<span className="text-primary group-hover:scale-105 transition-transform inline-block">AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {/* Featured AI Agents Dropdown - First */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium hover:text-primary transition-colors bg-transparent hover:scale-105 transform duration-200 text-white">
                    Featured AI Agents
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 w-48">
                      {featuredAgents.map((agent) => (
                        <li key={agent.title} className="row-span-1">
                          <Link 
                            to={agent.url}
                            onClick={() => handleNavigation(agent.url, 'hero')}
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">{agent.title}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            {/* Industries Dropdown - Second */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium hover:text-primary transition-colors bg-transparent hover:scale-105 transform duration-200 text-white">
                    Industries
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 w-48">
                      {industries.map((industry) => (
                        <li key={industry.title} className="row-span-1">
                          <Link 
                            to={industry.url}
                            onClick={() => handleNavigation(industry.url, `${industry.title.toLowerCase()}-hero`)}
                            className={`block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${
                              industry.title === 'Government' ? 'bg-primary/10 font-semibold' : ''
                            }`}
                          >
                            <div className="text-sm font-medium leading-none">{industry.title}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            
            {/* Our Solutions Link - Third */}
            <Link 
              to="/solutions" 
              onClick={() => handleNavigation('/solutions', 'solutions-hero')}
              className="text-sm font-medium hover:text-primary transition-colors hover:scale-105 transform duration-200 text-white"
            >
              Our Solutions
            </Link>
            
            {/* Partnership Link - Fourth */}
            <Link 
              to="/partnerships" 
              onClick={() => handleNavigation('/partnerships', 'partnerships-hero')}
              className="text-sm font-medium hover:text-primary transition-colors hover:scale-105 transform duration-200 text-white"
            >
              Partner Program
            </Link>
            
            {/* Resources Dropdown Menu - Fifth */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium hover:text-primary transition-colors bg-transparent hover:scale-105 transform duration-200 text-white">
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 w-48">
                      <li className="row-span-1">
                        <Link 
                          to="/blogs" 
                          onClick={() => handleNavigation('/blogs', 'blogs-hero')}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">Blogs</div>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            Read our latest insights on AI technology
                          </p>
                        </Link>
                      </li>
                      <li className="row-span-1">
                        <Link 
                          to="/case-studies" 
                          onClick={() => handleNavigation('/case-studies', 'case-studies-hero')}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">Case Studies</div>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            Explore our successful AI implementations
                          </p>
                        </Link>
                      </li>
                      <li className="row-span-1">
                        <Link 
                          to="/white-papers" 
                          onClick={() => handleNavigation('/white-papers', 'white-papers-hero')}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                        >
                          <div className="text-sm font-medium leading-none">White Papers</div>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            Download comprehensive AI insights and guides
                          </p>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            
            {/* Client Login Link - Sixth */}
            <Link 
              to="/login" 
              onClick={() => handleNavigation('/login', 'login-hero')}
              className="text-sm font-medium hover:text-primary transition-colors hover:scale-105 transform duration-200 text-white"
            >
              Client Login
            </Link>
            
            {/* Get Started CTA - Seventh */}
            <button
              onClick={() => handleNavigation('/contact', 'contact-hero')}
              className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-md"
            >
              Get Started
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden focus:outline-none hover:text-primary transition-transform hover:scale-110 text-white" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            aria-label="Toggle menu">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-[#111827]/95 backdrop-blur-md animate-fade-in-slow">
          <nav className="flex flex-col items-center justify-center h-full space-y-8 p-4">
            {/* Featured AI Agents Dropdown for Mobile */}
            <div className="flex flex-col items-center">
              <button 
                className="text-lg font-medium text-white flex items-center gap-2"
                onClick={() => setIsMobileFeaturedAgentsOpen(!isMobileFeaturedAgentsOpen)}
              >
                Featured AI Agents
                <ChevronDown className={`h-4 w-4 transition-transform ${isMobileFeaturedAgentsOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileFeaturedAgentsOpen && (
                <div className="flex flex-col items-center space-y-3 mt-4">
                  {featuredAgents.map((agent) => (
                    <button 
                      key={agent.title}
                      className="text-base font-medium hover:text-primary transition-colors text-white"
                      onClick={() => handleNavigation(agent.url, 'hero')}
                    >
                      {agent.title}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Industries Dropdown for Mobile */}
            <div className="flex flex-col items-center">
              <button 
                className="text-lg font-medium text-white flex items-center gap-2"
                onClick={() => setIsMobileIndustriesOpen(!isMobileIndustriesOpen)}
              >
                Industries
                <ChevronDown className={`h-4 w-4 transition-transform ${isMobileIndustriesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isMobileIndustriesOpen && (
                <div className="flex flex-col items-center space-y-3 mt-4">
                  {industries.map((industry) => (
                    <button 
                      key={industry.title}
                      className={`text-base font-medium hover:text-primary transition-colors text-white ${
                        industry.title === 'Government' ? 'text-primary font-semibold' : ''
                      }`}
                      onClick={() => handleNavigation(industry.url, `${industry.title.toLowerCase()}-hero`)}
                    >
                      {industry.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Updated mobile links in the correct order */}
            <button 
              className="text-lg font-medium hover:text-primary transition-colors text-white" 
              onClick={() => handleNavigation('/solutions', 'solutions-hero')}
            >
              Our Solutions
            </button>
            <button 
              className="text-lg font-medium hover:text-primary transition-colors text-white" 
              onClick={() => handleNavigation('/partnerships', 'partnerships-hero')}
            >
              Partner Program
            </button>
            <button 
              className="text-lg font-medium hover:text-primary transition-colors text-white" 
              onClick={() => handleNavigation('/blogs', 'blogs-hero')}
            >
              Blogs
            </button>
            <button 
              className="text-lg font-medium hover:text-primary transition-colors text-white" 
              onClick={() => handleNavigation('/case-studies', 'case-studies-hero')}
            >
              Case Studies
            </button>
            <button 
              className="text-lg font-medium hover:text-primary transition-colors text-white" 
              onClick={() => handleNavigation('/white-papers', 'white-papers-hero')}
            >
              White Papers
            </button>
            
            {/* Client Login Link for Mobile */}
            <button 
              className="text-lg font-medium hover:text-primary transition-colors text-white"
              onClick={() => handleNavigation('/login', 'login-hero')}
            >
              Client Login
            </button>
            
            {/* Get Started button */}
            <button
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              onClick={() => handleNavigation('/contact', 'contact-hero')}
            >
              Get Started
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
