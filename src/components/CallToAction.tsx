
import { Button } from '@/components/ui/button';
import { RocketLaunch } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Build Your AI Solution in 4 Weeks?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get started today with a free consultation to discuss your project requirements and see how our honest approach to AI development can help your organization.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-8 text-base font-medium text-primary-foreground shadow-sm transition-all duration-300 hover:shadow-lg hover:translate-y-[-2px]"
            >
              <RocketLaunch className="mr-2 h-5 w-5" />
              Get Started Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
