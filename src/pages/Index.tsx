
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Process from '@/components/Process';
import Pricing from '@/components/Pricing';
import Testimonials from '@/components/Testimonials';
import GovernmentSolutions from '@/components/GovernmentSolutions';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import DownloadLogo from '@/components/DownloadLogo';

const Index = () => {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <Process />
      <Pricing />
      <GovernmentSolutions />
      <Testimonials />
      <DownloadLogo />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
