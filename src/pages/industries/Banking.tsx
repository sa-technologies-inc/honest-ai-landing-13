
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Building2, Shield, FileText, AlertTriangle } from 'lucide-react';

const Banking = () => {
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
                <Building2 className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI Solutions for Banking
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Enhance your banking operations with AI-powered fraud detection, automated loan processing, and intelligent customer support systems that ensure security and efficiency.
            </p>
          </div>
        </div>
      </section>

      {/* Key Solutions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Key AI Solutions for Banking
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <AlertTriangle className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Risk Assessment</h3>
                <p className="text-muted-foreground">
                  Advanced AI models for credit scoring, fraud detection, and risk evaluation in real-time.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <FileText className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Document Processing</h3>
                <p className="text-muted-foreground">
                  Automated document verification, data extraction, and processing for faster loan approvals.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Shield className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Compliance Monitoring</h3>
                <p className="text-muted-foreground">
                  Continuous monitoring and reporting to ensure regulatory compliance and reduce audit risks.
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
              Benefits for Banking Institutions
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Enhanced Security</h3>
                <p className="text-muted-foreground">
                  AI-powered fraud detection can reduce financial losses by up to 50% while improving customer trust.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Faster Processing</h3>
                <p className="text-muted-foreground">
                  Automated document processing and risk assessment can reduce loan approval times from weeks to hours.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Regulatory Compliance</h3>
                <p className="text-muted-foreground">
                  Ensure continuous compliance with banking regulations and reduce the risk of costly penalties.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Customer Satisfaction</h3>
                <p className="text-muted-foreground">
                  Provide faster, more accurate services that improve customer experience and retention.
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

export default Banking;
