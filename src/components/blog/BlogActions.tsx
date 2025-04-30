
import { BookmarkIcon, ShareIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const BlogActions = () => {
  return (
    <div className="flex justify-end gap-2 mb-8">
      <Button variant="outline" size="sm" className="gap-1">
        <BookmarkIcon className="h-4 w-4" /> Save
      </Button>
      <Button variant="outline" size="sm" className="gap-1">
        <ShareIcon className="h-4 w-4" /> Share
      </Button>
    </div>
  );
};
