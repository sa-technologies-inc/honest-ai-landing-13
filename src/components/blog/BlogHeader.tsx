
import { CalendarIcon, ClockIcon, ImageOff, RefreshCw } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Skeleton } from "@/components/ui/skeleton";
import { useParams } from 'react-router-dom';

interface BlogHeaderProps {
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export const BlogHeader = ({ title, category, date, readTime, image }: BlogHeaderProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const { slug } = useParams();
  
  // Reset state when image changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
    setRetryCount(0);
  }, [image]);
  
  // Hardcode image paths to ensure consistency
  const getImageUrl = () => {
    if (slug === 'hiring-ai-agent-development-company') {
      // Using the confirmed working image path from console logs
      return '/lovable-uploads/381792f2-d9e1-4be5-b69f-33f52385857a.png';
    } else if (slug === 'choosing-right-ai-consulting-services') {
      return '/lovable-uploads/ce582cec-fec5-4e96-8206-62af0e9534c7.png';
    } else if (slug === 'custom-ai-solutions-4-week-mvp') {
      return '/lovable-uploads/d3008e44-294f-4d61-b2ae-b84867831ed8.png';
    }
    // Fallback image if somehow the specific paths don't match
    return image || 'https://placehold.co/1200x600?text=HonestAI+Blog';
  };
  
  const imageUrl = getImageUrl();
  
  // Handle retry loading
  const handleRetry = () => {
    if (retryCount < 3) {
      setImageError(false);
      setImageLoaded(false);
      setRetryCount(prev => prev + 1);
    }
  };
  
  return (
    <>
      {/* Category */}
      <div className="mb-4">
        <span className="inline-block py-1 px-3 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
          {category}
        </span>
      </div>
      
      {/* Title */}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
        {title}
      </h1>
      
      {/* Meta */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <CalendarIcon className="h-4 w-4" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-1">
          <ClockIcon className="h-4 w-4" />
          <span>{readTime}</span>
        </div>
      </div>
      
      {/* Featured Image */}
      <div className="mb-8 rounded-lg overflow-hidden bg-muted">
        {/* Loading Skeleton */}
        {!imageLoaded && !imageError && (
          <Skeleton className="w-full h-64 md:h-96" />
        )}
        
        {/* Error State */}
        {imageError && (
          <div className="w-full h-64 md:h-96 flex flex-col items-center justify-center text-muted-foreground bg-muted/50">
            <ImageOff className="h-12 w-12 mb-2" />
            <p className="mb-3">Image could not be loaded</p>
            <button 
              onClick={handleRetry}
              className="flex items-center gap-1 text-sm text-primary hover:text-primary/80"
            >
              <RefreshCw className="h-4 w-4" /> Try again
            </button>
          </div>
        )}
        
        {/* The Image */}
        <img 
          key={`${slug}-${retryCount}`}
          src={imageUrl} 
          alt={title} 
          className={`w-full h-64 md:h-96 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => {
            console.log(`Image loaded successfully for ${slug}!`);
            setImageLoaded(true);
          }}
          onError={(e) => {
            console.error(`Image failed to load for ${slug}: ${imageUrl}`);
            if (slug === 'hiring-ai-agent-development-company' && retryCount === 0) {
              console.log('Trying fallback image for hiring post detail page');
              setRetryCount(prev => prev + 1);
            } else {
              setImageError(true);
            }
          }}
        />
      </div>
    </>
  );
};
