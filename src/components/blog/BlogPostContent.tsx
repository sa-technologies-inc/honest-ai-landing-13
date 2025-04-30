
import { BlogHeader } from './BlogHeader';
import { BlogContentRenderer } from './BlogContentRenderer';
import { BlogCTA } from './BlogCTA';
import { BlogActions } from './BlogActions';
import { BlogNavigation } from './BlogNavigation';
import { BlogNotFound } from './BlogNotFound';
import { useBlogPost } from '@/hooks/useBlogPost';

export const BlogPostContent = () => {
  const { post } = useBlogPost();

  if (!post) {
    return <BlogNotFound />;
  }

  return (
    <>
      <BlogHeader 
        title={post.title}
        category={post.category}
        date={post.date}
        readTime={post.readTime}
        image={post.image}
      />
      
      <BlogActions />
      
      <BlogContentRenderer content={post.content} />
      
      <BlogCTA />
      
      <BlogNavigation />
    </>
  );
};
