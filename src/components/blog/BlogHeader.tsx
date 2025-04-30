
import { CalendarIcon, ClockIcon } from 'lucide-react';
import { useState } from 'react';
import { Skeleton } from "@/components/ui/skeleton";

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
  
  // Use the uploaded image as both primary and fallback
  const uploadedImage = "/lovable-uploads/d3008e44-294f-4d61-b2ae-b84867831ed8.png";
  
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
        
        {/* The Image */}
        <img 
          src={imageError ? uploadedImage : uploadedImage}
          alt={title} 
          className={`w-full h-64 md:h-96 object-cover transition-opacity duration-300 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
          onLoad={() => {
            console.log("Image loaded successfully:", uploadedImage);
            setImageLoaded(true);
          }}
          onError={() => {
            console.log("Image failed to load, using fallback");
            setImageError(true);
            setImageLoaded(true);
          }}
        />
      </div>
    </>
  );
};
