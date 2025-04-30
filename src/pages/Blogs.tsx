import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CalendarIcon, ClockIcon } from 'lucide-react';

// Sample blog data
const blogPosts = [
  {
    slug: 'custom-ai-solutions-4-week-mvp',
    title: 'How Custom AI Solutions Are Transforming Business Operations: build a working MVP in just 4 Weeks',
    description: 'Learn how our agile approach to AI development delivers functional AI solutions in a fraction of the time of traditional consulting engagements.',
    date: 'April 25, 2025',
    readTime: '5 min read',
    category: 'AI Development',
    image: '/lovable-uploads/custom-ai-solutions.png', // Updated image path
    author: {
      name: 'Alex Rodriguez',
      avatar: '/placeholder.svg'
    }
  },
  {
    slug: 'enterprise-ai-security',
    title: 'Enterprise-Grade Security for AI Applications',
    description: 'Discover the security protocols and best practices we implement to ensure your AI solutions meet the highest standards of data protection.',
    date: 'April 20, 2025',
    readTime: '8 min read',
    category: 'AI Security',
    image: '/placeholder.svg',
    author: {
      name: 'Sarah Chen',
      avatar: '/placeholder.svg'
    }
  },
  {
    slug: 'ai-in-government',
    title: 'How Government Agencies Are Using AI to Improve Public Services',
    description: 'Case studies showcasing how federal and local government agencies are implementing AI to enhance efficiency and service delivery.',
    date: 'April 15, 2025',
    readTime: '6 min read',
    category: 'Government AI',
    image: '/placeholder.svg',
    author: {
      name: 'Michael Washington',
      avatar: '/placeholder.svg'
    }
  }
];

// Blog post card component
const BlogCard = ({ post }: { post: typeof blogPosts[0] }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  return (
    <Link to={`/blogs/${post.slug}`} className="group">
      <div className="overflow-hidden rounded-lg border border-border hover:border-primary/40 transition-all duration-300 bg-card shadow-sm hover:shadow-md">
        <div className="relative h-48 overflow-hidden">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 flex items-center justify-center bg-muted">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}
          <img 
            src={imageError ? '/placeholder.svg' : post.image} 
            alt={post.title} 
            className={`object-cover w-full h-full transition-transform duration-300 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setImageLoaded(true)}
            onError={(e) => {
              console.log("Blog card image failed to load:", post.image);
              setImageError(true);
              setImageLoaded(true);
            }}
          />
          <span className="absolute top-3 right-3 bg-primary/90 text-white px-2 py-1 text-xs font-medium rounded">
            {post.category}
          </span>
        </div>
        <div className="p-6">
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
          <p className="text-muted-foreground line-clamp-3 mb-4">
            {post.description}
          </p>
          {/* Author section removed */}
        </div>
      </div>
    </Link>
  );
};

const Blogs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const filteredPosts = blogPosts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    post.description.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-16">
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
              {filteredPosts.map((post, index) => (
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
