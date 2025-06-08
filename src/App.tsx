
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
    console.log('App component mounted with HelmetProvider');
    
    // Aggressive cleanup of any incorrectly placed meta tags
    const cleanupMetaTags = () => {
      console.log('Running aggressive meta tag cleanup...');
      
      // Find all style elements and remove any meta content from them
      const styleTags = document.querySelectorAll('style');
      styleTags.forEach((styleTag, index) => {
        if (styleTag.textContent && styleTag.textContent.includes('<meta')) {
          console.warn(`Found meta tags in style tag ${index}, cleaning up...`);
          styleTag.textContent = styleTag.textContent.replace(/<meta[^>]*>/g, '');
        }
        if (styleTag.innerHTML && styleTag.innerHTML.includes('<meta')) {
          console.warn(`Found meta tags in style tag ${index} innerHTML, cleaning up...`);
          styleTag.innerHTML = styleTag.innerHTML.replace(/<meta[^>]*>/g, '');
        }
      });

      // Remove any meta tags that might be outside of head
      const bodyMetas = document.body.querySelectorAll('meta');
      bodyMetas.forEach((meta) => {
        console.warn('Found meta tag in body, removing:', meta.outerHTML);
        meta.remove();
      });

      // Ensure all meta tags are in head
      const allMetas = document.querySelectorAll('meta');
      allMetas.forEach((meta) => {
        if (meta.parentElement !== document.head) {
          console.warn('Found meta tag outside of head, moving to head:', meta.outerHTML);
          document.head.appendChild(meta);
        }
      });
    };

    // Run cleanup immediately and periodically
    cleanupMetaTags();
    const interval = setInterval(cleanupMetaTags, 1000);

    return () => clearInterval(interval);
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
