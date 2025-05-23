
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, ArrowRight, Instagram, Linkedin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const location = useLocation();

  // Check if we're on the contact page or elsewhere (homepage)
  const isContactPage = location.pathname === '/contact';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast({
      title: "Message Sent",
      description: "Thank you! We'll get back to you shortly.",
    });
    
    setName('');
    setEmail('');
    setCompany('');
    setMessage('');
    setIsSubmitting(false);
  };

  // If not on contact page, show the CTA section
  if (!isContactPage) {
    return (
      <section id="contact" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
              Contact Us
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to Build Your AI Solution in 4 Weeks?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Get started today with a free consultation to discuss your project requirements and see how our honest approach to AI development can help your organization.
            </p>
            <Link to="/contact">
              <Button size="lg" className="rounded-full px-8">
                Get in Touch
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // If on contact page, show the full form
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block py-1 px-3 mb-4 text-xs font-medium tracking-wider text-primary rounded-full bg-primary/10">
              Contact Us
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Ready to Build Your AI Solution in 4 Weeks?
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Get started today with a free consultation to discuss your project requirements and see how our honest approach to AI development can help your organization.
            </p>
          </div>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <Input 
                  id="name" 
                  placeholder="Your name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="Your email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="company" className="text-sm font-medium">
                Company
              </label>
              <Input 
                id="company" 
                placeholder="Your company name" 
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium">
                Message
              </label>
              <Textarea 
                id="message" 
                placeholder="Tell us about your project or ask us a question" 
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              />
            </div>
            
            <Button 
              type="submit" 
              className="w-full rounded-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Sending...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Send className="h-4 w-4" />
                  Send Message
                </span>
              )}
            </Button>
            
            {/* Social Media Links - Below the form for better visibility */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-center font-medium mb-4">Connect With Us</p>
              <div className="flex justify-center gap-8">
                <a 
                  href="https://www.linkedin.com/company/honest-aiagents/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex flex-col items-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-8 w-8 mb-2" />
                  <span className="text-sm">LinkedIn</span>
                </a>
                <a 
                  href="https://www.instagram.com/honestaibysatlabs/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex flex-col items-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label="Instagram"
                >
                  <Instagram className="h-8 w-8 mb-2" />
                  <span className="text-sm">Instagram</span>
                </a>
                <a 
                  href="https://api.whatsapp.com/send/?phone=917058644492&text&type=phone_number&app_absent=0" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex flex-col items-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                  aria-label="WhatsApp"
                >
                  {/* Correct WhatsApp SVG icon */}
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
                    <path d="M3.4 8.4 2 22l13.6-1.4c.6.3 1.2.4 1.9.4 4.4 0 8-3.6 8-8s-3.6-8-8-8-8 3.6-8 8c0 1.3.3 2.6 1 3.8" />
                    <path d="m8.5 14.5 6-6" />
                    <path d="m14.5 14.5-6-6" />
                  </svg>
                  <span className="text-sm">WhatsApp</span>
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
