
import { Clock, Shield, FileCheck, MessageSquare } from 'lucide-react';

const Benefits = () => {
  return (
    <section className="py-16 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300 hover:shadow-lg">
            <Clock className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold text-slate-800">4-Week Delivery</h3>
            <p className="text-sm text-slate-600">Guaranteed timeline</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300 hover:shadow-lg" style={{
            animationDelay: "100ms"
          }}>
            <Shield className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold text-slate-800">Enterprise Grade</h3>
            <p className="text-sm text-slate-600">Rigorous security</p>
          </div>
          <div className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm flex flex-col items-center text-center animate-fade-in transform hover:scale-105 transition-all duration-300 hover:shadow-lg" style={{
            animationDelay: "200ms"
          }}>
            <FileCheck className="h-8 w-8 text-primary mb-3" />
            <h3 className="mb-1 text-3xl font-bold text-slate-800">Custom Solutions</h3>
            <p className="text-sm text-slate-600">Built for your needs</p>
          </div>
          <div className="bg-gradient-to-br from-primary to-primary/90 p-6 rounded-lg border-2 border-primary/20 shadow-lg flex flex-col items-center text-center animate-fade-in transform hover:scale-110 transition-all duration-300 hover:shadow-xl ring-2 ring-primary/30" style={{
            animationDelay: "300ms"
          }}>
            <MessageSquare className="h-8 w-8 text-white mb-3" />
            <h3 className="mb-1 text-3xl font-bold text-white">No-BS Approach</h3>
            <p className="text-sm text-white/90">Clear communication & feedback</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
