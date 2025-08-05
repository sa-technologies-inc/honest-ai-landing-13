import { HomeIcon, BookOpen, Users, Phone, FileText, Building2, Lightbulb } from "lucide-react";
import Index from "./pages/Index";
import CaseStudies from "./pages/CaseStudies";
import ContactUs from "./pages/ContactUs";
import Blogs from "./pages/Blogs";
import Teams from "./pages/Teams";
import Partnerships from "./pages/Partnerships";
import Solutions from "./pages/Solutions";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import BlogPost from "./pages/BlogPost";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import InsuranceClaimsDetail from "./pages/InsuranceClaimsDetail";
import VirtualAssistantDetail from "./pages/VirtualAssistantDetail";
import ManufacturingDataDetail from "./pages/ManufacturingDataDetail";
import RetailMLOpsDetail from "./pages/RetailMLOpsDetail";
import WhitePapers from "./pages/WhitePapers";
import Admin from "./pages/Admin";
import Retail from "./pages/industries/Retail";
import Banking from "./pages/industries/Banking";
import Insurance from "./pages/industries/Insurance";
import Government from "./pages/industries/Government";
import Manufacturing from "./pages/industries/Manufacturing";
import Pharmaceuticals from "./pages/industries/Pharmaceuticals";
import Sitemap from "./components/Sitemap";
import EnterpriseAssetDiscoveryDetailPage from "./pages/EnterpriseAssetDiscoveryDetail";
import FintechMarketIntelligenceDetailPage from "./pages/FintechMarketIntelligenceDetail";
import DrugDiscoveryAutomationDetailPage from "./pages/DrugDiscoveryAutomationDetail";
import AutomotivePersonalizationDetailPage from "./pages/AutomotivePersonalizationDetail";
import SustainabilityUtilityDetailPage from "./pages/SustainabilityUtilityDetail";
import HealthcareKnowledgeDetailPage from "./pages/HealthcareKnowledgeDetail";
import DigitalHealthcareDetailPage from "./pages/DigitalHealthcareDetail";
import SpeechSupportDetailPage from "./pages/SpeechSupportDetail";
import FinancialCrimeDetailPage from "./pages/FinancialCrimeDetail";
import SalesEnablementDetailPage from "./pages/SalesEnablementDetail";
import AIDueDiligence from "./pages/AIDueDiligence";
import AIFinServ from "./pages/AIFinServ";
import AIVoiceAgent from "./pages/AIVoiceAgent";

export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "Solutions",
    to: "/solutions",
    icon: <Lightbulb className="h-4 w-4" />,
    page: <Solutions />,
  },
  {
    title: "Case Studies",
    to: "/case-studies",
    icon: <FileText className="h-4 w-4" />,
    page: <CaseStudies />,
  },
  {
    title: "White Papers",
    to: "/white-papers",
    icon: <FileText className="h-4 w-4" />,
    page: <WhitePapers />,
  },
  {
    title: "Blog",
    to: "/blogs",
    icon: <BookOpen className="h-4 w-4" />,
    page: <Blogs />,
  },
  {
    title: "Teams",
    to: "/teams",
    icon: <Users className="h-4 w-4" />,
    page: <Teams />,
  },
  {
    title: "Partnerships",
    to: "/partnerships",
    icon: <Building2 className="h-4 w-4" />,
    page: <Partnerships />,
  },
  {
    title: "Contact",
    to: "/contact",
    icon: <Phone className="h-4 w-4" />,
    page: <ContactUs />,
  },
  {
    title: "Sitemap",
    to: "/sitemap",
    page: <Sitemap />,
  },
  {
    title: "Dashboard",
    to: "/dashboard",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Dashboard />,
  },
  {
    title: "Login",
    to: "/login",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Login />,
  },
  {
    title: "Admin",
    to: "/admin",
    page: <Admin />,
  },
  {
    title: "Blog Post",
    to: "/blogs/:slug",
    page: <BlogPost />,
  },
  {
    title: "Insurance Claims Detail",
    to: "/case-studies/insurance-claims-automation",
    page: <InsuranceClaimsDetail />,
  },
  {
    title: "Virtual Assistant Detail",
    to: "/case-studies/virtual-assistant-banking",
    page: <VirtualAssistantDetail />,
  },
  {
    title: "Manufacturing Data Detail",
    to: "/case-studies/manufacturing-data-integration",
    page: <ManufacturingDataDetail />,
  },
  {
    title: "Retail MLOps Detail",
    to: "/case-studies/retail-mlops-platform",
    page: <RetailMLOpsDetail />,
  },
  {
    title: "Enterprise Asset Discovery Detail",
    to: "/case-studies/enterprise-asset-discovery",
    page: <EnterpriseAssetDiscoveryDetailPage />,
  },
  {
    title: "Fintech Market Intelligence Detail", 
    to: "/case-studies/fintech-market-intelligence",
    page: <FintechMarketIntelligenceDetailPage />,
  },
  {
    title: "Drug Discovery Automation Detail",
    to: "/case-studies/drug-discovery-automation", 
    page: <DrugDiscoveryAutomationDetailPage />,
  },
  {
    title: "Automotive Personalization Detail",
    to: "/case-studies/automotive-personalization-ai",
    page: <AutomotivePersonalizationDetailPage />,
  },
  {
    title: "Sustainability Utility Intelligence Detail",
    to: "/case-studies/sustainability-utility-intelligence",
    page: <SustainabilityUtilityDetailPage />,
  },
  {
    title: "Healthcare Knowledge Productivity Detail",
    to: "/case-studies/healthcare-knowledge-productivity",
    page: <HealthcareKnowledgeDetailPage />,
  },
  {
    title: "Digital Healthcare AI Detail",
    to: "/case-studies/digital-healthcare-ai",
    page: <DigitalHealthcareDetailPage />,
  },
  {
    title: "Speech Support AI Detail",
    to: "/case-studies/speech-support-ai",
    page: <SpeechSupportDetailPage />,
  },
  {
    title: "Financial Crime AI Detail",
    to: "/case-studies/financial-crime-ai",
    page: <FinancialCrimeDetailPage />,
  },
  {
    title: "Sales Enablement AI Detail",
    to: "/case-studies/sales-enablement-ai",
    page: <SalesEnablementDetailPage />,
  },
  {
    title: "AI Due Diligence",
    to: "/ai-due-diligence",
    page: <AIDueDiligence />,
  },
  {
    title: "AI FinServ",
    to: "/ai-finserv",
    page: <AIFinServ />,
  },
  {
    title: "AI Voice Agent",
    to: "/ai-voice-agent",
    page: <AIVoiceAgent />,
  },
  {
    title: "Case Study Detail",
    to: "/case-studies/:id",
    page: <CaseStudyDetail />,
  },
  {
    title: "Retail Industry",
    to: "/industries/retail",
    page: <Retail />,
  },
  {
    title: "Banking Industry",
    to: "/industries/banking",
    page: <Banking />,
  },
  {
    title: "Insurance Industry",
    to: "/industries/insurance",
    page: <Insurance />,
  },
  {
    title: "Government Industry",
    to: "/industries/government",
    page: <Government />,
  },
  {
    title: "Manufacturing Industry",
    to: "/industries/manufacturing",
    page: <Manufacturing />,
  },
  {
    title: "Pharmaceuticals Industry",
    to: "/industries/pharmaceuticals",
    page: <Pharmaceuticals />,
  },
];
