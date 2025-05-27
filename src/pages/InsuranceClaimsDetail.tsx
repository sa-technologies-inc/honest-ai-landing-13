
import { useParams } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import InsuranceClaimsDetail from '@/components/case-studies/InsuranceClaimsDetail';

const InsuranceClaimsDetailPage = () => {
  const { id } = useParams();

  return (
    <main className="min-h-screen">
      <div className="bg-[#051836] w-full">
        <Navbar />
      </div>
      <InsuranceClaimsDetail caseStudyId={id} />
      <Footer />
    </main>
  );
};

export default InsuranceClaimsDetailPage;
