
import { BlogPostLayout } from '@/components/blog/BlogPostLayout';
import { BlogPostContent } from '@/components/blog/BlogPostContent';
import { Helmet } from 'react-helmet-async';
import { useBlogPost } from '@/hooks/useBlogPost';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';

const BlogPost = () => {
  const { post } = useBlogPost();
  const { slug } = useParams();

  // Debug logging for meta tag updates
  useEffect(() => {
    console.log('BlogPost component mounted for slug:', slug);
    console.log('Post data:', post);
    
    // Small delay to check if meta tags are applied
    setTimeout(() => {
      const title = document.title;
      const description = document.querySelector('meta[name="description"]')?.getAttribute('content');
      const ogTitle = document.querySelector('meta[property="og:title"]')?.getAttribute('content');
      
      console.log('Applied meta tags:');
      console.log('- Title:', title);
      console.log('- Description:', description);
      console.log('- OG Title:', ogTitle);
    }, 100);
  }, [slug, post]);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post?.title || "Blog Post",
    "description": post?.description || "AI insights and industry expertise from Honest AI",
    "author": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://www.honestai.us",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"
      }
    },
    "datePublished": post?.date || new Date().toISOString(),
    "dateModified": post?.date || new Date().toISOString(),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.honestai.us/blogs/${slug}`
    },
    "image": post?.image || "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"
  };

  // If no post found, show a basic meta setup
  if (!post) {
    return (
      <>
        <Helmet>
          <title>Blog Post Not Found | Honest AI</title>
          <meta name="description" content="The requested blog post could not be found. Browse our latest AI insights and industry expertise." />
          <link rel="canonical" href={`https://www.honestai.us/blogs/${slug}`} />
        </Helmet>
        <BlogPostLayout>
          <BlogPostContent />
        </BlogPostLayout>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`${post.title} | Honest AI Blog`}</title>
        <meta name="description" content={post.description} />
        <meta name="keywords" content={`${post.category}, artificial intelligence, technology insights, ${post.title}`} />
        <meta name="author" content="Honest AI" />
        <meta name="robots" content="index, follow" />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://www.honestai.us/blogs/${slug}`} />
        <meta property="og:image" content={post.image} />
        <meta property="og:site_name" content="Honest AI" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post.title} />
        <meta name="twitter:description" content={post.description} />
        <meta name="twitter:image" content={post.image} />
        <meta name="twitter:site" content="@honestai" />
        
        {/* Article specific tags */}
        <meta property="article:published_time" content={post.date} />
        <meta property="article:author" content="Honest AI" />
        <meta property="article:section" content={post.category} />
        
        <link rel="canonical" href={`https://www.honestai.us/blogs/${slug}`} />
        
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      <BlogPostLayout>
        <BlogPostContent />
      </BlogPostLayout>
    </>
  );
};

export default BlogPost;
