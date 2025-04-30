
import { CalendarIcon, ClockIcon } from 'lucide-react';
import { useState } from 'react';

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
  
  // Use a fallback image when the primary image fails to load
  const fallbackImage = "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b";
  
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
          src={imageError ? fallbackImage : image}
          alt={title} 
          className={`w-full h-64 md:h-96 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => {
            console.log("Image loaded successfully:", imageError ? fallbackImage : image);
            setImageLoaded(true);
          }}
          onError={() => {
            console.log("Image failed to load, using fallback:", image);
            setImageError(true);
            setImageLoaded(true);
          }}
        />
      </div>
    </>
  );
};
