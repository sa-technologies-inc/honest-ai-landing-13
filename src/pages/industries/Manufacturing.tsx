
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Factory, TrendingUp, CheckCircle, Settings } from 'lucide-react';

const Manufacturing = () => {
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
                <Factory className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI Solutions for Manufacturing
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Optimize your manufacturing operations with AI-powered quality control, predictive maintenance, and supply chain optimization solutions that increase efficiency and reduce downtime.
            </p>
          </div>
        </div>
      </section>

      {/* Key Solutions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Key AI Solutions for Manufacturing
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Predictive Analytics</h3>
                <p className="text-muted-foreground">
                  Predictive maintenance and demand forecasting to optimize operations and reduce unplanned downtime.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <CheckCircle className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Quality Assurance</h3>
                <p className="text-muted-foreground">
                  Automated quality control with computer vision and machine learning for defect detection.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Settings className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Process Optimization</h3>
                <p className="text-muted-foreground">
                  Continuous process improvement through AI-driven analysis and optimization recommendations.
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
              Benefits for Manufacturing Companies
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Reduced Downtime</h3>
                <p className="text-muted-foreground">
                  Predictive maintenance can reduce unplanned downtime by up to 50% and extend equipment life.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Improved Quality</h3>
                <p className="text-muted-foreground">
                  AI-powered quality control can detect defects with 99%+ accuracy, reducing waste and rework.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Cost Optimization</h3>
                <p className="text-muted-foreground">
                  Optimize resource utilization and supply chain management to reduce operational costs.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Competitive Advantage</h3>
                <p className="text-muted-foreground">
                  Data-driven insights enable faster decision-making and more agile response to market changes.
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

export default Manufacturing;
