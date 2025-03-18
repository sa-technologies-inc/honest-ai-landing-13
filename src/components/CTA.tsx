
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full filter blur-3xl opacity-10"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full filter blur-3xl opacity-10"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 animate-fade-in">
            Ready for AI that actually delivers?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-4 animate-fade-in">
            Book a consultation today and have your custom AI agent up and running in just 4 weeks.
          </p>
          <p className="text-lg text-primary-foreground/80 mb-10 animate-fade-in">
            We offer specialized solutions for businesses and government agencies with security and compliance requirements.
          </p>
          
          <div className="max-w-md mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 animate-fade-in">
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="sr-only">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Full Name"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="email" className="sr-only">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20"
                  required
                />
              </div>
              
              <div>
                <label htmlFor="company" className="sr-only">Company</label>
                <input
                  type="text"
                  id="company"
                  placeholder="Company"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
              </div>
              
              <div>
                <label htmlFor="sector" className="sr-only">Sector</label>
                <select
                  id="sector"
                  className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-white/20"
                >
                  <option value="" className="bg-primary text-primary-foreground">Select Sector</option>
                  <option value="business" className="bg-primary text-primary-foreground">Business</option>
                  <option value="government" className="bg-primary text-primary-foreground">Government</option>
                  <option value="healthcare" className="bg-primary text-primary-foreground">Healthcare</option>
                  <option value="other" className="bg-primary text-primary-foreground">Other</option>
                </select>
              </div>
              
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-white text-primary font-medium rounded-lg px-6 py-3 transition-all duration-300 hover:shadow-lg hover:bg-white/90"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>
          
          <p className="mt-8 text-sm text-primary-foreground/60 animate-fade-in">
            By submitting this form, you agree to our privacy policy and terms of service.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTA;
