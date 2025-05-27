
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RetailMLOpsDetail from '@/components/case-studies/RetailMLOpsDetail';

const RetailMLOpsDetailPage = () => {
  const { id } = useParams();

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <RetailMLOpsDetail caseStudyId={id} />
      <Footer />
    </main>
  );
};

export default RetailMLOpsDetailPage;
