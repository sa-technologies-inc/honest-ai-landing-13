
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';
import { Helmet } from 'react-helmet-async';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Login page mounted, React Helmet should update meta tags now');
    
    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
      console.log('Login page - Current title:', title);
      console.log('Login page - Current meta description:', description);
      console.log('Login page - Current OG title:', ogTitle);
      console.log('Login page - Current OG image:', ogImage);
    }, 100);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        toast({
          title: "Login Failed",
          description: error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Welcome back!",
          description: "You have successfully logged in.",
        });
        navigate('/dashboard');
      }
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Client Login | Honest AI",
    "description": "Secure client login portal for Honest AI customers",
    "mainEntity": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    }
  };

  return (
    <>
      <Helmet>
        <html lang="en" />
        <title>Client Login | Access Your AI Dashboard | Honest AI</title>
        <meta name="description" content="Secure client login portal for Honest AI customers. Access your AI project dashboard, track development progress, view project timelines, and manage your custom AI agent implementations." />
        <meta name="keywords" content="client login, AI dashboard access, secure portal, AI project management, customer portal login" />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="noindex, nofollow" />
        <meta name="googlebot" content="noindex, nofollow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        
        <link rel="canonical" href="https://www.honestai.us/login" />
        
        <meta property="og:site_name" content="Honest AI" />
        <meta property="og:title" content="Client Login | Access Your AI Dashboard | Honest AI" />
        <meta property="og:description" content="Secure client portal for AI project management. Access your dashboard to track development progress, view timelines, and manage your custom AI implementations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/login" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:secure_url" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Honest AI Client Login Portal" />
        <meta property="og:image:type" content="image/png" />
        <meta property="og:locale" content="en_US" />
        
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@honestai" />
        <meta name="twitter:creator" content="@honestai" />
        <meta name="twitter:title" content="Client Login | Access Your AI Dashboard | Honest AI" />
        <meta name="twitter:description" content="Secure client portal for AI project management. Access your dashboard to track development progress and manage implementations." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:image:alt" content="Honest AI Client Login" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <main className="min-h-screen bg-background">
        <div className="bg-[#051836] w-full">
          <Navbar />
        </div>

        <section className="py-20 md:py-32">
          <div className="container mx-auto px-6">
            <div className="flex justify-center">
              <Card className="w-full max-w-md">
                <CardHeader className="space-y-1">
                  <CardTitle className="text-2xl text-center">Client Login</CardTitle>
                  <CardDescription className="text-center">
                    Enter your credentials to access your dashboard
                  </CardDescription>
                </CardHeader>
                <CardContent className="grid gap-4">
                  <form onSubmit={handleLogin}>
                    <div className="grid gap-2">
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
                    <div className="grid gap-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                    <Button disabled={isLoading} type="submit" className="w-full mt-4">
                      {isLoading ? "Logging in..." : "Login"}
                    </Button>
                  </form>
                  <div className="text-sm text-muted-foreground text-center mt-2">
                    Don't have an account? <Link to="/contact" className="text-primary hover:underline">Contact us</Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Login;
