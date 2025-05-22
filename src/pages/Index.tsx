
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Testimonials from '@/components/Testimonials';
import GovernmentSolutions from '@/components/GovernmentSolutions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <main className="min-h-screen">
      <div className="bg-[#111827] w-full">
        <Navbar />
      </div>
      <Hero />
      <Services />
      <Process />
      <GovernmentSolutions />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
