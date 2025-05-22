
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuList, NavigationMenuTrigger } from "@/components/ui/navigation-menu";
import { useIsMobile } from '@/hooks/use-mobile';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;
  const isMobile = useIsMobile();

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

  // Close mobile menu when changing route
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  // Determine whether we're on homepage or another page
  const isHomePage = currentPath === '/';
  
  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-4 sm:px-6 md:px-12',
      isScrolled 
        ? 'bg-[#051836] shadow-sm' 
        : 'bg-[#051836]'
    )}>
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl sm:text-4xl font-display font-bold tracking-tighter group text-white z-20">
            honest<span className="text-primary group-hover:scale-105 transition-transform inline-block">AI</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {/* Partnership Link - Now First - Updated text to "Partner Program" */}
            <Link to="/partnerships" className="text-sm font-medium hover:text-primary transition-colors hover:scale-105 transform duration-200 text-white">
              Partner Program
            </Link>
            
            {/* Resources Dropdown Menu - Now Second */}
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-sm font-medium hover:text-primary transition-colors bg-transparent hover:scale-105 transform duration-200 text-white">
                    Resources
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <ul className="grid gap-3 p-4 w-48 bg-white">
                      <li className="row-span-1">
                        <Link to="/blogs" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground" onClick={() => setIsMobileMenuOpen(false)}>
                          <div className="text-sm font-medium leading-none">Blogs</div>
                          <p className="line-clamp-2 text-xs text-muted-foreground">
                            Read our latest insights on AI technology
                          </p>
                        </Link>
                      </li>
                    </ul>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            
            <a href="#contact" className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:bg-primary/90 hover:scale-105 hover:shadow-md">
              Get Started
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden focus:outline-none hover:text-primary transition-transform hover:scale-110 text-white z-20" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            aria-label="Toggle menu">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-0 z-10 bg-[#051836]/95 backdrop-blur-md animate-fade-in-slow md:hidden">
          <nav className="flex flex-col items-center justify-center h-screen space-y-8 p-4">
            {/* Updated mobile menu label to "Partner Program" */}
            <Link to="/partnerships" className="text-lg font-medium hover:text-primary transition-colors text-white" onClick={() => setIsMobileMenuOpen(false)}>
              Partner Program
            </Link>
            <Link to="/blogs" className="text-lg font-medium hover:text-primary transition-colors text-white" onClick={() => setIsMobileMenuOpen(false)}>
              Blogs
            </Link>
            <a href="#contact" className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90" onClick={() => setIsMobileMenuOpen(false)}>
              Get Started
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
