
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
  
  // For the specific blog post, ensure we use the new image
  const blogImage = image === '/lovable-uploads/233f6c36-bdc5-4708-bb2c-f3aa2211bc70.png' 
    ? '/lovable-uploads/0ee0b1c4-b00c-44da-9818-8c2a8d0ea8d9.png'
    : image;
  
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
          src={blogImage}
          alt={title} 
          className={`w-full h-64 md:h-96 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => {
            console.log("Image loaded successfully:", blogImage);
            setImageLoaded(true);
          }}
          onError={(e) => {
            console.log("Image failed to load:", blogImage);
            setImageError(true);
            setImageLoaded(true);
          }}
        />
      </div>
    </>
  );
};
