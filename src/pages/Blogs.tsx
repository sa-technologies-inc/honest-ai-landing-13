
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CalendarIcon, ClockIcon, ImageOff, RefreshCw } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

// Convert blog data from object to array for easier rendering
const blogPostsArray = Object.entries(blogPosts).map(([slug, post]) => ({
  slug,
  ...post
}));

// Blog post card component
const BlogCard = ({ post }: { post: typeof blogPostsArray[0] }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const { toast } = useToast();
  
  // Reset state when post changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
    setRetryCount(0);
  }, [post.slug]);
  
  // Use specific images for each blog post with consistent paths
  const getImageUrl = () => {
    if (post.slug === 'choosing-right-ai-consulting-services') {
      return '/lovable-uploads/ce582cec-fec5-4e96-8206-62af0e9534c7.png';
    } else if (post.slug === 'hiring-ai-agent-development-company') {
      // Using a reliable Unsplash image for the problematic post
      return 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&h=400';
    } else if (post.slug === 'custom-ai-solutions-4-week-mvp') {
      return '/lovable-uploads/d3008e44-294f-4d61-b2ae-b84867831ed8.png';
    }
    // Fallback image for safety
    return 'https://placehold.co/600x400?text=HonestAI+Blog';
  };
  
  const imageUrl = getImageUrl();
  
  // Handle retry loading
  const handleRetry = () => {
    if (retryCount < 3) {
      setImageError(false);
      setImageLoaded(false);
      setRetryCount(prev => prev + 1);
      toast({
        title: "Retrying image load",
        description: "Attempting to load the image again...",
      });
    }
  };
  
  return (
    <Link to={`/blogs/${post.slug}`} className="group">
      <div className="overflow-hidden rounded-lg border border-border hover:border-primary/40 transition-all duration-300 bg-card shadow-sm hover:shadow-md h-full flex flex-col">
        <div className="relative h-48 overflow-hidden">
          {/* Loading Skeleton */}
          {!imageLoaded && !imageError && (
            <Skeleton className="absolute inset-0" />
          )}
          
          {/* Error State */}
          {imageError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-muted-foreground bg-muted/50">
              <div className="flex flex-col items-center">
                <ImageOff className="h-8 w-8 mb-1" />
                <span className="text-xs mb-2">Image unavailable</span>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    handleRetry();
                  }}
                  className="flex items-center gap-1 text-xs text-primary hover:text-primary/80"
                >
                  <RefreshCw className="h-3 w-3" /> Retry
                </button>
              </div>
            </div>
          )}
          
          <img 
            key={`${post.slug}-${retryCount}`} 
            src={imageUrl} 
            alt={post.title} 
            className={`object-cover w-full h-full transition-transform duration-300 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => {
              console.log(`Image loaded successfully for card: ${post.slug}`);
              setImageLoaded(true);
            }}
            onError={(e) => {
              console.error(`Image failed to load for card: ${post.slug} - Path: ${imageUrl}`);
              setImageError(true);
            }}
          />
          <span className="absolute top-3 right-3 bg-primary/90 text-white px-2 py-1 text-xs font-medium rounded">
            {post.category}
          </span>
        </div>
        <div className="p-6 flex flex-col flex-grow">
          <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <CalendarIcon className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <ClockIcon className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
          <h3 className="text-xl font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="text-muted-foreground line-clamp-3 mb-4 flex-grow">
            {post.description}
          </p>
        </div>
      </div>
    </Link>
  );
};

const Blogs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  
  useEffect(() => {
    // Check if we have a section to scroll to from navigation state
    if (location.state && location.state.scrollToId) {
      const element = document.getElementById(location.state.scrollToId);
      if (element) {
        const navbarHeight = document.querySelector('header')?.offsetHeight || 0;
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        
        // Add a small delay to ensure the page is fully loaded
        setTimeout(() => {
          window.scrollTo({
            top: elementPosition - navbarHeight - 20, // Extra 20px for padding
            behavior: 'smooth'
          });
        }, 100);
      }
      
      // Clear the state to prevent scrolling on refresh
      window.history.replaceState({}, document.title);
    }
  }, [location]);
  
  const filteredPosts = blogPostsArray.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-16">
        <section id="blogs-hero" className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="max-w-4xl mx-auto text-center mb-12">
            <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
              HonestAI Insights
            </span>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Latest Insights on AI Development & Implementation
            </h1>
            <p className="text-lg text-muted-foreground">
              Expert perspectives on practical AI solutions, development strategies, 
              and real-world implementation stories.
            </p>
          </div>
          
          {/* Search */}
          <div className="max-w-xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-10 rounded-lg border border-border focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <span className="absolute left-3 top-1/2 -translate-y-1/2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </span>
            </div>
          </div>
          
          {/* Blog Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              {filteredPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <h3 className="text-xl font-medium mb-2">No articles found</h3>
              <p className="text-muted-foreground">Try adjusting your search term</p>
            </div>
          )}
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Blogs;
