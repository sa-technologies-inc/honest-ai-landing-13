
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Teams from "./pages/Teams";
import NotFound from "./pages/NotFound";
import Blogs from "./pages/Blogs";
import BlogPost from "./pages/BlogPost";
import Partnerships from "./pages/Partnerships";
import ContactUs from "./pages/ContactUs";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetailPage from "./pages/CaseStudyDetail";
import InsuranceClaimsDetailPage from "./pages/InsuranceClaimsDetail";
import VirtualAssistantDetailPage from "./pages/VirtualAssistantDetail";
import { useEffect } from "react";

const queryClient = new QueryClient();

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  
  if (!isLoggedIn) {
    return <Navigate to="/login" />;
  }
  
  return <>{children}</>;
};

const App = () => {
  // Enhanced Zoho SalesIQ initialization
  useEffect(() => {
    // Function to initialize Zoho with retries
    const initializeZoho = () => {
      console.log('Attempting to initialize Zoho SalesIQ...');
      
      if (window.$zoho && window.$zoho.salesiq) {
        console.log('Zoho SalesIQ object found, initializing...');
        
        try {
          // Set up the ready function
          window.$zoho.salesiq.ready = function() {
            console.log('Zoho SalesIQ ready callback triggered');
            
            // Force widget to be visible
            setTimeout(() => {
              try {
                if (window.$zoho.salesiq.floatbutton) {
                  window.$zoho.salesiq.floatbutton.visible('show');
                  console.log('Zoho widget visibility set to show');
                }
                if (window.$zoho.salesiq.chat) {
                  window.$zoho.salesiq.chat.start();
                  console.log('Zoho chat started');
                }
              } catch (e) {
                console.log('Error in Zoho ready callback:', e);
              }
            }, 1000);
          };
          
          // Try to trigger initialization if the widget is already loaded
          if (typeof window.$zoho.salesiq.ready === 'function') {
            window.$zoho.salesiq.ready();
          }
          
        } catch (e) {
          console.log('Error initializing Zoho SalesIQ:', e);
        }
      } else {
        console.log('Zoho SalesIQ not yet loaded, retrying...');
        // Retry after a short delay
        setTimeout(initializeZoho, 2000);
      }
    };

    // Start initialization with a small delay to ensure DOM is ready
    const timer = setTimeout(initializeZoho, 1000);
    
    // Also try again after page is fully loaded
    const retryTimer = setTimeout(initializeZoho, 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(retryTimer);
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/teams" 
              element={
                <ProtectedRoute>
                  <Teams />
                </ProtectedRoute>
              } 
            />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogPost />} />
            <Route path="/partnerships" element={<Partnerships />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/financial-advisory-gen-ai" element={<CaseStudyDetailPage />} />
            <Route path="/case-studies/insurance-claims-automation" element={<InsuranceClaimsDetailPage />} />
            <Route path="/case-studies/virtual-assistant-banking" element={<VirtualAssistantDetailPage />} />
            <Route path="/case-studies/:id" element={<CaseStudyDetailPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
