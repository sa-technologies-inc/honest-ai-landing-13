
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Instagram, Linkedin } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const Contact = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Check if we're on the contact page or elsewhere (homepage)
  const isContactPage = location.pathname === '/contact';

  const handleGetInTouch = () => {
    navigate('/contact', { state: { scrollToId: 'contact-hero' } });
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
            <Button size="lg" className="rounded-full px-8" onClick={handleGetInTouch}>
              Get in Touch
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  // If on contact page, show the iframe form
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
          
          {/* Zoho Form iframe */}
          <div className="mb-8">
            <iframe 
              aria-label='HonestAI' 
              frameBorder="0" 
              style={{height:'500px', width:'100%', border:'none'}} 
              src='https://forms.zohopublic.in/satechsoftwareipvtltd/form/HonestAI/formperma/_7RGf2K9KRDNdUguBH0jxSwkA3TQqCTxSZXhoT23MAQ'
            />
          </div>
          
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
                href="https://www.instagram.com/honestai.us/profilecard/?igsh=OGV4eTQ0YnBkN201" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex flex-col items-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-8 w-8 mb-2" />
                <span className="text-sm">Instagram</span>
              </a>
              <a 
                href="https://api.whatsapp.com/send/?phone=917058188896&text&type=phone_number&app_absent=0" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex flex-col items-center text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110"
                aria-label="WhatsApp"
              >
                <img 
                  src="/lovable-uploads/3b52cc21-e812-4aaa-9ed1-f4b68b27f86c.png" 
                  alt="WhatsApp" 
                  className="h-8 w-8 mb-2" 
                />
                <span className="text-sm">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
