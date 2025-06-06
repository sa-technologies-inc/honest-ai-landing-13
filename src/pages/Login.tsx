import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Lock, LogIn, Menu, X } from 'lucide-react';
import { signInWithEmail, isAuthenticated } from '@/auth/clientAuth';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { Helmet } from 'react-helmet-async';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Check if user is already logged in
  useEffect(() => {
    const checkAuth = async () => {
      const authenticated = await isAuthenticated();
      if (authenticated) {
        navigate('/dashboard');
      }
    };
    
    checkAuth();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      // For demo purposes, use predefined credentials or Supabase
      if (email === 'marketing@satincorp.com' && password === 'Pranav@SAT2025') {
        // Simulate API delay
        setTimeout(() => {
          toast({
            title: "Login successful",
            description: "Welcome to your dashboard!",
          });
          
          // Store login state in localStorage (for demo)
          localStorage.setItem('isLoggedIn', 'true');
          
          // Redirect to dashboard
          navigate('/dashboard');
          setIsLoading(false);
        }, 1000);
      } else {
        // Try Supabase authentication
        const { data, error } = await signInWithEmail(email, password);
        
        if (error) {
          throw new Error(error.message || 'Failed to authenticate');
        }
        
        if (data?.user) {
          toast({
            title: "Login successful",
            description: "Welcome to your dashboard!",
          });
          
          // Store login state for components that use it
          localStorage.setItem('isLoggedIn', 'true');
          
          // Redirect to dashboard
          navigate('/dashboard');
        }
      }
    } catch (error: any) {
      toast({
        title: "Access denied",
        description: error.message || "Please check your credentials or contact support.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleMobileNavigation = (path: string) => {
    setIsMobileMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      <Helmet>
        <title>Secure Client Portal Login | Access Your AI Projects | Honest AI</title>
        <meta name="description" content="Secure login for Honest AI clients. Access your personalized dashboard, view AI project progress, manage integrations, and connect with your dedicated development team." />
        <link rel="canonical" href="https://www.honestai.us/login" />
        <meta property="og:title" content="Secure Client Portal Login | Access Your AI Projects | Honest AI" />
        <meta property="og:description" content="Enterprise-grade secure login portal for Honest AI clients to access project dashboards, progress tracking, and team collaboration tools." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/login" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Secure Client Portal Login | Access Your AI Projects | Honest AI" />
        <meta name="twitter:description" content="Enterprise-grade secure login portal for Honest AI clients to access project dashboards and collaboration tools." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="flex flex-col min-h-screen" id="login-hero">
        {/* Desktop Navbar - Hidden on Mobile */}
        <div className="hidden md:block">
          <Navbar />
        </div>

        {/* Mobile Navigation Header - Only visible on mobile with white background */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 px-4 py-3 shadow-sm">
          <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter text-gray-900">
              honest<span className="text-primary">AI</span>
            </Link>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-900 hover:text-primary transition-colors"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay - Only visible when menu is open with white background */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-16 z-40 bg-white">
            <nav className="flex flex-col items-center justify-center h-full space-y-8 p-4">
              <button 
                className="text-lg font-medium hover:text-primary transition-colors text-gray-900" 
                onClick={() => handleMobileNavigation('/')}
              >
                Home
              </button>
              <button 
                className="text-lg font-medium hover:text-primary transition-colors text-gray-900" 
                onClick={() => handleMobileNavigation('/partnerships')}
              >
                Partner Program
              </button>
              <button 
                className="text-lg font-medium hover:text-primary transition-colors text-gray-900" 
                onClick={() => handleMobileNavigation('/blogs')}
              >
                Blogs
              </button>
              <button 
                className="text-lg font-medium hover:text-primary transition-colors text-gray-900" 
                onClick={() => handleMobileNavigation('/case-studies')}
              >
                Case Studies
              </button>
              <button 
                className="text-lg font-medium text-primary transition-colors" 
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Client Login
              </button>
              <button
                className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
                onClick={() => handleMobileNavigation('/contact')}
              >
                Get Started
              </button>
            </nav>
          </div>
        )}

        {/* Main Content - Adjusted padding for mobile */}
        <div className="flex-grow flex items-center justify-center bg-background px-4 py-12 pt-20 md:pt-24">
          <div className="w-full max-w-md space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold tracking-tight">Client Portal</h1>
              <p className="mt-2 text-muted-foreground">
                Sign in to your account to access your projects
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Sign In</CardTitle>
                <CardDescription>
                  Enter your email and password to access your dashboard
                </CardDescription>
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="Enter your email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <a 
                        href="#" 
                        className="text-xs text-primary hover:underline"
                        onClick={(e) => {
                          e.preventDefault();
                          toast({
                            title: "Password Reset",
                            description: "If this were a real app, we'd send you a reset link.",
                          });
                        }}
                      >
                        Forgot password?
                      </a>
                    </div>
                    <Input 
                      id="password" 
                      type="password" 
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    type="submit" 
                    className="w-full" 
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Signing in...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <LogIn className="h-4 w-4" />
                        Sign In
                      </span>
                    )}
                  </Button>
                </CardFooter>
              </form>
            </Card>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <a 
                  href="#" 
                  className="text-primary hover:underline"
                  onClick={(e) => {
                    e.preventDefault();
                    toast({
                      title: "Account Request",
                      description: "Please contact our team to get an account set up.",
                    });
                  }}
                >
                  Contact us to get access
                </a>
              </p>
            </div>

            <div className="flex items-center justify-center">
              <Lock className="mr-2 h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Secure login protected with enterprise-grade encryption
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
};

export default Login;
