
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

export const BlogCTA = () => {
  // Handle scrolling to contact section when navigating from a different page
  const handleClick = () => {
    // Add a small delay to allow navigation to complete before scrolling
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <div className="mt-12 mb-8 p-6 bg-primary/10 rounded-lg border border-primary/20">
      <h3 className="text-xl font-semibold mb-3">Ready to build your AI solution in 4 weeks?</h3>
      <p className="mb-4">Contact us today to discuss how our rapid development approach can help you achieve your AI goals quickly and effectively.</p>
      <Button asChild>
        <Link to="/#contact" onClick={handleClick}>Get Started</Link>
      </Button>
    </div>
  );
};
