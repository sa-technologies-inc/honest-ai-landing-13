
import { CalendarIcon, ClockIcon } from 'lucide-react';
import { useState, useEffect } from 'react';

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
  const maxRetries = 3;
  
  // Force image reload on component mount
  useEffect(() => {
    // Clear any cached version of the image
    const timestamp = new Date().getTime();
    const img = new Image();
    img.src = `${image}?t=${timestamp}`;
    
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, []);

  // Attempt to retry loading the image if it fails
  useEffect(() => {
    if (imageError && retryCount < maxRetries) {
      const timer = setTimeout(() => {
        console.log(`Retrying image load (${retryCount + 1}/${maxRetries}):`, image);
        setImageError(false);
        setRetryCount(prevCount => prevCount + 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [imageError, retryCount, image]);

  // Use a hardcoded path for this specific blog post as a fallback
  const shouldUseHardcodedImage = imageError && image.includes('8eebdb5c-597c-49b8-8212-3501cc089f9c');
  const displayImage = shouldUseHardcodedImage ? 
    '/lovable-uploads/custom-ai-solutions.png' : 
    imageError ? '/placeholder.svg' : image;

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
        {/* Loading Indicator */}
        {!imageLoaded && !imageError && (
          <div className="flex items-center justify-center h-64 md:h-96">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        {/* The Image */}
        <img 
          key={`${displayImage}-${retryCount}`} // Force re-render on retry
          src={displayImage}
          alt={title} 
          className={`w-full h-64 md:h-96 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => {
            console.log("Image loaded successfully:", displayImage);
            setImageLoaded(true);
          }}
          onError={(e) => {
            console.log("Image failed to load:", displayImage);
            if (retryCount >= maxRetries) {
              setImageError(true);
              setImageLoaded(true);
            }
          }}
        />
      </div>
    </>
  );
};
