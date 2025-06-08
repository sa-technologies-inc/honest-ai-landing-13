
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CalendarIcon, ClockIcon, ImageOff, RefreshCw } from 'lucide-react';
import { blogPosts } from '../data/blogData';
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Helmet } from 'react-helmet-async';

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
  
  const imageUrl = post.image;
  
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
        <div className="relative h-48 overflow-hidden bg-gray-100">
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
              console.log(`Card image loaded successfully for: ${post.slug}: ${imageUrl}`);
              setImageLoaded(true);
            }}
            onError={(e) => {
              console.error(`Card image failed to load for: ${post.slug} - Path: ${imageUrl}`);
              // Try fallback image
              if (!imageUrl.includes('unsplash')) {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&h=400';
              } else {
                setImageError(true);
              }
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
  
  // Debug meta tag application
  useEffect(() => {
    console.log('Blogs page mounted, checking meta tags...');
    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      console.log('Blogs page - Title:', title);
      console.log('Blogs page - Description:', description);
    }, 100);
  }, []);
  
  // Handle scroll to section when navigating from other pages
  useEffect(() => {
    if (location.state && location.state.scrollToId) {
      const sectionId = location.state.scrollToId;
      const element = document.getElementById(sectionId);
      
      if (element) {
        // Add a small delay to ensure the page is fully loaded
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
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
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Honest AI Blog",
    "description": "Latest insights on AI technology, industry trends, and enterprise solutions from Honest AI experts",
    "url": "https://www.honestai.us/blogs",
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"
      }
    },
    "mainEntity": {
      "@type": "ItemList",
      "name": "Blog Posts",
      "description": "Collection of AI insights and industry expertise"
    }
  };

  return (
    <>
      <Helmet prioritizeSeoTags>
        <title>AI Industry Insights & Expert Analysis | Enterprise AI Blog | Honest AI</title>
        <meta name="description" content="Stay ahead with expert insights on enterprise AI trends, implementation strategies, real-world case analyses, and cutting-edge AI development techniques from seasoned industry practitioners and thought leaders." />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        
        <link rel="canonical" href="https://www.honestai.us/blogs" />
        
        <meta property="og:title" content="AI Industry Insights & Expert Analysis | Enterprise AI Blog | Honest AI" />
        <meta property="og:description" content="Expert insights on enterprise AI trends, implementation strategies, and real-world case analyses from seasoned AI practitioners and industry leaders. Stay informed on the latest AI developments." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.honestai.us/blogs" />
        <meta property="og:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta property="og:site_name" content="Honest AI" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Industry Insights & Expert Analysis | Enterprise AI Blog | Honest AI" />
        <meta name="twitter:description" content="Expert insights on enterprise AI trends and implementation strategies from industry practitioners. Latest AI development techniques and case analyses." />
        <meta name="twitter:image" content="https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png" />
        <meta name="twitter:site" content="@honestai" />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Navbar />
        
        <main className="flex-grow pt-32 pb-16" id="blogs-hero">
          <section className="container mx-auto px-6">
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
    </>
  );
};

export default Blogs;
