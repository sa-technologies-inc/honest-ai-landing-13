
import { ReactNode, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

interface BlogPostLayoutProps {
  children: ReactNode;
}

export const BlogPostLayout = ({ children }: BlogPostLayoutProps) => {
  useEffect(() => {
    // Scroll to top when the page loads
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-16">
        {/* Back to Blogs Button at the top */}
        <div className="container mx-auto px-6 mb-8">
          <div className="max-w-3xl mx-auto">
            <Button variant="outline" asChild className="gap-2 mb-6">
              <Link to="/blogs">
                <ChevronLeft className="h-4 w-4" />
                Back to Blogs
              </Link>
            </Button>
          </div>
        </div>
        
        <article className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            {children}
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
};
