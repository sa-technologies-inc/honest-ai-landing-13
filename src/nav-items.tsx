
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
    title: "Blog Post",
    to: "/blog/:slug",
    page: <BlogPost />,
  },
  {
    title: "Case Study Detail",
    to: "/case-studies/:id",
    page: <CaseStudyDetail />,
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
];
