
import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Calendar } from 'lucide-react';

const Blogs = () => {
  const blogs = [
    {
      id: 1,
      title: "How Custom AI Solutions Are Transforming Business Operations: A 4-Week MVP Journey from Concept to Reality",
      excerpt: "The world doesn't need more hype about artificial intelligence. It needs working, tangible, value-delivering solutions. For many business leaders, the promise of AI is clear: automation, smarter decisions, better customer experiences...",
      date: "April 25, 2025",
      slug: "custom-ai-solutions-4-week-mvp",
      imageUrl: "https://images.unsplash.com/photo-1677442135167-fbacb02ae72d?q=80&w=1932&auto=format&fit=crop"
    }
    // More blogs can be added here in the future
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-28 pb-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Insights, strategies, and stories about AI technology and its transformative impact on businesses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <Link 
                key={blog.id} 
                to={`/blogs/${blog.slug}`}
                className="group block transition-all duration-300 hover:shadow-lg rounded-lg overflow-hidden border border-border/50 hover:border-primary/20"
              >
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={blog.imageUrl} 
                    alt={blog.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{blog.date}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{blog.title}</h3>
                  <p className="text-muted-foreground line-clamp-3">{blog.excerpt}</p>
                  <div className="mt-4 inline-flex items-center text-primary font-medium">
                    Read more
                    <svg
                      className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blogs;
