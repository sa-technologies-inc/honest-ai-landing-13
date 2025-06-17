
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Teams from "./pages/Teams";
import Partnerships from "./pages/Partnerships";
import Blogs from "./pages/Blogs";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import Solutions from "./pages/Solutions";
import CaseStudies from "./pages/CaseStudies";
import WhitePapers from "./pages/WhitePapers";
import ContactUs from "./pages/ContactUs";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import VirtualAssistantDetail from "./pages/VirtualAssistantDetail";
import InsuranceClaimsDetail from "./pages/InsuranceClaimsDetail";
import ManufacturingDataDetail from "./pages/ManufacturingDataDetail";
import RetailMLOpsDetail from "./pages/RetailMLOpsDetail";

// Industry pages
import Banking from "./pages/industries/Banking";
import Insurance from "./pages/industries/Insurance";
import Manufacturing from "./pages/industries/Manufacturing";
import Pharmaceuticals from "./pages/industries/Pharmaceuticals";
import Retail from "./pages/industries/Retail";
import Government from "./pages/industries/Government";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/solutions" element={<Solutions />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/white-papers" element={<WhitePapers />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
            <Route path="/case-studies/virtual-assistant-banking" element={<VirtualAssistantDetail />} />
            <Route path="/case-studies/insurance-claims-automation" element={<InsuranceClaimsDetail />} />
            <Route path="/case-studies/manufacturing-data-insights" element={<ManufacturingDataDetail />} />
            <Route path="/case-studies/retail-mlops-platform" element={<RetailMLOpsDetail />} />
            
            {/* Industry Routes */}
            <Route path="/industries/banking" element={<Banking />} />
            <Route path="/industries/insurance" element={<Insurance />} />
            <Route path="/industries/manufacturing" element={<Manufacturing />} />
            <Route path="/industries/pharmaceuticals" element={<Pharmaceuticals />} />
            <Route path="/industries/retail" element={<Retail />} />
            <Route path="/industries/government" element={<Government />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
