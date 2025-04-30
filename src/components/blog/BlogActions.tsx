
import { useState } from 'react';
import { BookmarkIcon, ShareIcon, Linkedin, Mail, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { toast } from 'sonner';
import { useLocation } from 'react-router-dom';

export const BlogActions = () => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const location = useLocation();
  
  // Get the full URL for sharing
  const shareUrl = window.location.origin + location.pathname;
  const shareTitle = document.title;
  
  // Social share URLs
  const shareUrls = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
    email: `mailto:?subject=${encodeURIComponent(shareTitle)}&body=${encodeURIComponent(`Check out this article: ${shareUrl}`)}`
  };

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked);
    toast.success(isBookmarked ? 'Removed from bookmarks' : 'Added to bookmarks');
  };

  const handleShare = (platform: keyof typeof shareUrls) => {
    try {
      window.open(shareUrls[platform], '_blank');
      toast.success(`Shared via ${platform.charAt(0).toUpperCase() + platform.slice(1)}`);
    } catch (error) {
      console.error(`Error sharing to ${platform}:`, error);
      toast.error(`Could not share to ${platform}`);
    }
  };

  return (
    <div className="flex justify-end gap-2 mb-8">
      <Button 
        variant="outline" 
        size="sm" 
        className="gap-1"
        onClick={handleBookmark}
      >
        <BookmarkIcon className={`h-4 w-4 ${isBookmarked ? 'fill-primary' : ''}`} /> 
        {isBookmarked ? 'Saved' : 'Save'}
      </Button>
      
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm" className="gap-1">
            <ShareIcon className="h-4 w-4" /> Share
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-2" align="end">
          <div className="flex flex-col gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 w-full justify-start"
              onClick={() => handleShare('whatsapp')}
            >
              <MessageCircle className="h-4 w-4 text-green-500" />
              WhatsApp
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 w-full justify-start"
              onClick={() => handleShare('linkedin')}
            >
              <Linkedin className="h-4 w-4 text-blue-500" />
              LinkedIn
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 w-full justify-start"
              onClick={() => handleShare('email')}
            >
              <Mail className="h-4 w-4 text-gray-500" />
              Email
            </Button>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
