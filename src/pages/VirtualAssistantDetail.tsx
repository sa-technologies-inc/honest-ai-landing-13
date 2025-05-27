
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import VirtualAssistantDetail from '@/components/case-studies/VirtualAssistantDetail';

const VirtualAssistantDetailPage = () => {
  const { id } = useParams();

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <VirtualAssistantDetail caseStudyId={id} />
      <Footer />
    </main>
  );
};

export default VirtualAssistantDetailPage;
