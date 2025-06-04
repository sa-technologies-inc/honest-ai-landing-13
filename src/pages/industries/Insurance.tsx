
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Shield, FileCheck, Users, BarChart3 } from 'lucide-react';

const Insurance = () => {
  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-primary/10 rounded-2xl p-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI Solutions for Insurance
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Streamline your insurance operations with AI-powered claims processing, risk evaluation, and automated underwriting solutions that reduce costs and improve customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Key Solutions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Key AI Solutions for Insurance
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <FileCheck className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Claims Automation</h3>
                <p className="text-muted-foreground">
                  Automated claims processing with document analysis, fraud detection, and instant approvals.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <BarChart3 className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Risk Analysis</h3>
                <p className="text-muted-foreground">
                  Advanced risk modeling and assessment for more accurate pricing and underwriting decisions.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Users className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Customer Onboarding</h3>
                <p className="text-muted-foreground">
                  Streamlined digital onboarding with automated document verification and policy setup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Benefits for Insurance Companies
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Faster Claims Processing</h3>
                <p className="text-muted-foreground">
                  Reduce claims processing time from days to minutes with automated document analysis and decision-making.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Fraud Prevention</h3>
                <p className="text-muted-foreground">
                  AI-powered fraud detection can identify suspicious patterns and reduce fraudulent claims by up to 40%.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Improved Accuracy</h3>
                <p className="text-muted-foreground">
                  More accurate risk assessment and pricing leading to better profitability and competitive advantage.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Enhanced Customer Experience</h3>
                <p className="text-muted-foreground">
                  Faster onboarding and claims processing improve customer satisfaction and retention rates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Insurance;
