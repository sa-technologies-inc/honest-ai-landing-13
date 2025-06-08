
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { navItems } from "./nav-items";
import { useEffect } from "react";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    // Debug: Check if HelmetProvider is working and force meta tag cleanup
    console.log('App component mounted with HelmetProvider');
    
    // Remove any incorrectly placed meta tags from style sections
    const styleTags = document.querySelectorAll('style');
    styleTags.forEach((styleTag) => {
      if (styleTag.textContent && styleTag.textContent.includes('<meta')) {
        console.warn('Found meta tags in style section, attempting cleanup');
        // Clear the style tag if it contains meta tags (this shouldn't happen but just in case)
        styleTag.textContent = styleTag.textContent.replace(/<meta[^>]*>/g, '');
      }
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <HelmetProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {navItems.map(({ to, page }, index) => (
                <Route key={index} path={to} element={page} />
              ))}
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </HelmetProvider>
    </QueryClientProvider>
  );
};

export default App;
