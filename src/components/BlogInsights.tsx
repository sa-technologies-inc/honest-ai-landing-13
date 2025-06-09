
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { blogPosts } from '@/data/blogData';

const BlogInsights = () => {
  const navigate = useNavigate();
  
  // Select only the first 3 blog posts to display
  const featuredPosts = Object.entries(blogPosts)
    .map(([slug, post]) => ({
      slug,
      ...post,
    }))
    .slice(0, 3);

  const handleReadMoreBlogs = () => {
    navigate('/blogs', { state: { scrollToId: 'blogs-hero' } });
  };

  return (
    <section id="blog-insights" className="py-20 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
            Latest Insights
          </span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            From Our <span className="text-primary">Blog</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Expert perspectives on AI development, industry trends, and practical advice for your business.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link to={`/blogs/${post.slug}`} className="block h-full">
                <Card className="overflow-hidden h-full hover:shadow-lg transition-shadow duration-300">
                  <div className="relative w-full h-48 bg-gray-100">
                    <img 
                      src={post.image} 
                      alt={`Blog post cover image: ${post.title} - ${post.description}`}
                      className="w-full h-full object-cover"
                      onLoad={() => console.log(`Image loaded for ${post.slug}: ${post.image}`)}
                      onError={(e) => {
                        console.error(`Image failed to load for ${post.slug}: ${post.image}`);
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=600&h=400';
                      }}
                    />
                    <div className="absolute top-4 right-4 bg-blue-600 text-white py-1 px-3 rounded-md text-xs font-medium">
                      {post.category}
                    </div>
                  </div>
                  
                  <CardContent className="p-6">
                    <div className="flex items-center text-sm text-muted-foreground mb-3">
                      <span className="flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {post.date}
                      </span>
                      <span className="mx-2">•</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 className="font-bold text-xl mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-muted-foreground line-clamp-3">{post.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Read More Blogs CTA */}
        <div className="text-center">
          <Button size="lg" className="px-8 py-3" onClick={handleReadMoreBlogs}>
            Read More Blogs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogInsights;
