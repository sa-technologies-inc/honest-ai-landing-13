
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ManufacturingDataDetail from '@/components/case-studies/ManufacturingDataDetail';

const ManufacturingDataDetailPage = () => {
  const { id } = useParams();

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <ManufacturingDataDetail caseStudyId={id} />
      <Footer />
    </main>
  );
};

export default ManufacturingDataDetailPage;
