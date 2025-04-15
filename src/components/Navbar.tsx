
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Menu, X, CheckCircle, Shield, Clock, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-4 px-6 md:px-12',
        isScrolled
          ? 'glass shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <a href="#" className="text-2xl font-display font-bold text-foreground tracking-tighter">
            honest<span className="text-primary">AI</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-sm font-medium hover:text-primary transition-colors flex items-center">
              <CheckCircle className="h-4 w-4 mr-1" />
              Services
            </a>
            <a href="#process" className="text-sm font-medium hover:text-primary transition-colors flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              Our Process
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors flex items-center">
              <Shield className="h-4 w-4 mr-1" />
              Pricing
            </a>
            <a href="#testimonials" className="text-sm font-medium hover:text-primary transition-colors flex items-center">
              <MessageSquare className="h-4 w-4 mr-1" />
              Testimonials
            </a>
            <a 
              href="#contact" 
              className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
            >
              Get Started
            </a>
            <Link 
              to="/login" 
              className="inline-flex h-10 items-center justify-center rounded-full bg-secondary px-6 text-sm font-medium text-secondary-foreground shadow-sm transition-colors hover:bg-secondary/80"
            >
              Client Login
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="glass fixed inset-0 top-16 z-40 animate-fade-in-slow">
          <nav className="flex flex-col items-center justify-center h-full space-y-8 p-4">
            <a 
              href="#services" 
              className="text-lg font-medium hover:text-primary transition-colors flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <CheckCircle className="h-5 w-5 mr-2" />
              Services
            </a>
            <a 
              href="#process" 
              className="text-lg font-medium hover:text-primary transition-colors flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Clock className="h-5 w-5 mr-2" />
              Our Process
            </a>
            <a 
              href="#pricing" 
              className="text-lg font-medium hover:text-primary transition-colors flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <Shield className="h-5 w-5 mr-2" />
              Pricing
            </a>
            <a 
              href="#testimonials" 
              className="text-lg font-medium hover:text-primary transition-colors flex items-center"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <MessageSquare className="h-5 w-5 mr-2" />
              Testimonials
            </a>
            <a 
              href="#contact" 
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Get Started
            </a>
            <Link 
              to="/login"
              className="inline-flex h-12 items-center justify-center rounded-full bg-secondary px-8 text-base font-medium text-secondary-foreground shadow-sm transition-colors hover:bg-secondary/80"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Client Login
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
