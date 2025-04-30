
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export const BlogNavigation = () => {
  return (
    <div className="mt-12 flex justify-between">
      <Button variant="outline" asChild className="gap-2">
        <Link to="/blogs">
          <ChevronLeft className="h-4 w-4" />
          Back to Blogs
        </Link>
      </Button>
    </div>
  );
};
