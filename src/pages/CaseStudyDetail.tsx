
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CaseStudyDetail from '@/components/case-studies/CaseStudyDetail';

const CaseStudyDetailPage = () => {
  const { id } = useParams();

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <CaseStudyDetail caseStudyId={id} />
      <Footer />
    </main>
  );
};

export default CaseStudyDetailPage;
