
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { navItems } from "./nav-items";
import { useEffect } from "react";

const queryClient = new QueryClient();

const App = () => {
  useEffect(() => {
    console.log('App component mounted - Direct DOM approach');
    
    // Global meta tag protection
    const protectMetaTags = () => {
      // Check every second for misplaced meta tags and fix them
      const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) {
              const element = node as Element;
              
              // If a meta tag is added outside of head, move it
              if (element.tagName === 'META' && element.parentElement !== document.head) {
                console.log('Moving misplaced meta tag to head:', element.outerHTML);
                document.head.appendChild(element);
              }
              
              // Check for meta tags in style elements
              if (element.tagName === 'STYLE') {
                if (element.innerHTML && element.innerHTML.includes('<meta')) {
                  console.log('Removing meta tags from style element');
                  element.innerHTML = element.innerHTML.replace(/<meta[^>]*>/g, '');
                }
              }
              
              // Check child elements
              const childMetas = element.querySelectorAll('meta');
              childMetas.forEach((meta) => {
                if (meta.parentElement !== document.head) {
                  console.log('Moving child meta tag to head:', meta.outerHTML);
                  document.head.appendChild(meta);
                }
              });
            }
          });
        });
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true
      });

      return observer;
    };

    const observer = protectMetaTags();

    return () => observer.disconnect();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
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
    </QueryClientProvider>
  );
};

export default App;
