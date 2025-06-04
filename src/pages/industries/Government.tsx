
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Users, Bot, FileText, BarChart3 } from 'lucide-react';

const Government = () => {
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
                <Users className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI Solutions for Government
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Modernize government services with AI-powered citizen service automation, document processing, and administrative efficiency solutions that improve public service delivery.
            </p>
          </div>
        </div>
      </section>

      {/* Key Solutions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Key AI Solutions for Government
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Bot className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Public Service Bots</h3>
                <p className="text-muted-foreground">
                  24/7 automated citizen services for information, applications, and support across multiple channels.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <FileText className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Form Processing</h3>
                <p className="text-muted-foreground">
                  Automated processing of government forms, applications, and documents with intelligent data extraction.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <BarChart3 className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Data Analytics</h3>
                <p className="text-muted-foreground">
                  Advanced analytics for policy insights, resource optimization, and evidence-based decision making.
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
              Benefits for Government Agencies
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Improved Citizen Services</h3>
                <p className="text-muted-foreground">
                  Provide 24/7 access to government services and information, improving citizen satisfaction and engagement.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Cost Reduction</h3>
                <p className="text-muted-foreground">
                  Automate routine processes to reduce operational costs and reallocate resources to high-value activities.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Transparency & Accountability</h3>
                <p className="text-muted-foreground">
                  Data-driven insights and automated reporting improve transparency and evidence-based policy making.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Operational Efficiency</h3>
                <p className="text-muted-foreground">
                  Streamline administrative processes and reduce processing times for permits, applications, and services.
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

export default Government;
