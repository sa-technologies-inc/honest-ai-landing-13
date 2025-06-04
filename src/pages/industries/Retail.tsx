
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShoppingCart, Bot, TrendingUp, Target } from 'lucide-react';

const Retail = () => {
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
                <ShoppingCart className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              AI Solutions for Retail
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Transform your retail operations with AI-powered customer service automation, inventory optimization, and personalized shopping experiences that drive revenue and customer satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Key Solutions */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Key AI Solutions for Retail
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Bot className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">AI Chatbots</h3>
                <p className="text-muted-foreground">
                  24/7 customer support automation with intelligent product recommendations and order assistance.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <TrendingUp className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Demand Forecasting</h3>
                <p className="text-muted-foreground">
                  Predictive analytics to optimize inventory levels and reduce stockouts or overstock situations.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-8 shadow-lg">
                <Target className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-4">Recommendation Engines</h3>
                <p className="text-muted-foreground">
                  Personalized product suggestions that increase average order value and customer engagement.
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
              Benefits for Retail Businesses
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Increased Revenue</h3>
                <p className="text-muted-foreground">
                  AI-powered personalization and inventory optimization can increase sales by 15-25% while reducing operational costs.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Enhanced Customer Experience</h3>
                <p className="text-muted-foreground">
                  Provide instant, personalized support and recommendations that keep customers engaged and satisfied.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Operational Efficiency</h3>
                <p className="text-muted-foreground">
                  Automate routine tasks and optimize inventory management to reduce costs and improve margins.
                </p>
              </div>
              
              <div className="text-left">
                <h3 className="text-xl font-semibold mb-3">Data-Driven Insights</h3>
                <p className="text-muted-foreground">
                  Make informed decisions with AI-powered analytics and predictive modeling capabilities.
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

export default Retail;
