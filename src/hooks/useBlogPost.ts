
import { useParams } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

export const useBlogPost = () => {
  const { slug } = useParams();
  const post = slug ? blogPosts[slug as keyof typeof blogPosts] : null;
  
  return { post };
};
