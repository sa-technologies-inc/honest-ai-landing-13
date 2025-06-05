
import { BlogPostLayout } from '@/components/blog/BlogPostLayout';
import { BlogPostContent } from '@/components/blog/BlogPostContent';
import { Helmet } from 'react-helmet-async';
import { useBlogPost } from '@/hooks/useBlogPost';
import { useParams } from 'react-router-dom';

const BlogPost = () => {
  const { post } = useBlogPost();
  const { slug } = useParams();

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post?.title || "Blog Post",
    "description": post?.description || "AI insights and industry expertise from Honest AI",
    "author": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Honest AI",
      "url": "https://honestai.lovable.app",
      "logo": {
        "@type": "ImageObject",
        "url": "https://honestai.lovable.app/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"
      }
    },
    "datePublished": post?.date || new Date().toISOString(),
    "dateModified": post?.date || new Date().toISOString(),
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://honestai.lovable.app/blog/${slug}`
    },
    "image": post?.image || "/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"
  };

  return (
    <>
      <Helmet>
        <title>{post?.title ? `${post.title} | Honest AI Blog` : 'Blog Post | Honest AI'}</title>
        <meta name="description" content={post?.description || "AI insights and industry expertise from Honest AI"} />
        <meta name="keywords" content={`${post?.category || 'AI'}, artificial intelligence, technology insights, ${post?.title || 'blog'}`} />
        
        <meta property="og:title" content={post?.title || "Blog Post | Honest AI"} />
        <meta property="og:description" content={post?.description || "AI insights and industry expertise from Honest AI"} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://honestai.lovable.app/blog/${slug}`} />
        <meta property="og:image" content={post?.image || "/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"} />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={post?.title || "Blog Post | Honest AI"} />
        <meta name="twitter:description" content={post?.description || "AI insights and industry expertise from Honest AI"} />
        <meta name="twitter:image" content={post?.image || "/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png"} />
        
        <meta name="robots" content="index, follow" />
        <meta name="author" content="Honest AI" />
        <link rel="canonical" href={`https://honestai.lovable.app/blog/${slug}`} />
        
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
