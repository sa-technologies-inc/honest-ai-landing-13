
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { navItems } from "./nav-items";
import RetailMLOpsDetailPage from "./pages/RetailMLOpsDetail";
import InsuranceClaimsDetailPage from "./pages/InsuranceClaimsDetail";
import ManufacturingDataDetailPage from "./pages/ManufacturingDataDetail";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {navItems.map(({ to, page }) => (
            <Route key={to} path={to} element={page} />
          ))}
          <Route path="/retail-mlops-detail" element={<RetailMLOpsDetailPage />} />
          <Route path="/insurance-claims-detail" element={<InsuranceClaimsDetailPage />} />
          <Route path="/manufacturing-data-detail" element={<ManufacturingDataDetailPage />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
