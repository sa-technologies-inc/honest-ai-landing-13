
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageViewEvent {
  page_title: string;
  page_location: string;
  page_path: string;
}

const SEOAnalytics = () => {
  const location = useLocation();

  useEffect(() => {
    // Track page views with Google Analytics
    const trackPageView = () => {
      if (typeof window !== 'undefined' && typeof gtag !== 'undefined') {
        const pageViewData: PageViewEvent = {
          page_title: document.title,
          page_location: window.location.href,
          page_path: location.pathname
        };

        gtag('config', 'G-2Q14HMLM3Q', pageViewData);
        gtag('event', 'page_view', pageViewData);
      }
    };

    // Track with a small delay to ensure page is fully loaded
    const timeoutId = setTimeout(trackPageView, 100);

    return () => clearTimeout(timeoutId);
  }, [location.pathname]);

  useEffect(() => {
    // Performance monitoring
    const trackPerformance = () => {
      if ('PerformanceObserver' in window) {
        const observer = new PerformanceObserver((list) => {
          const entries = list.getEntries();
          entries.forEach((entry) => {
            if (entry.entryType === 'navigation') {
              const navigationEntry = entry as PerformanceNavigationTiming;
              
              // Track Core Web Vitals
              if (typeof window !== 'undefined' && typeof gtag !== 'undefined') {
                gtag('event', 'page_load_time', {
                  event_category: 'Performance',
                  event_label: location.pathname,
                  value: Math.round(navigationEntry.loadEventEnd - navigationEntry.loadEventStart)
                });
              }
            }
          });
        });

        observer.observe({ entryTypes: ['navigation'] });

        return () => observer.disconnect();
      }
    };

    trackPerformance();
  }, [location.pathname]);

  // Track user engagement
  useEffect(() => {
    let scrollDepth = 0;
    let timeOnPage = Date.now();

    const trackScrollDepth = () => {
      const scrollPosition = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentDepth = Math.round((scrollPosition / pageHeight) * 100);

      if (currentDepth > scrollDepth && currentDepth % 25 === 0) {
        scrollDepth = currentDepth;
        
        if (typeof window !== 'undefined' && typeof gtag !== 'undefined') {
          gtag('event', 'scroll_depth', {
            event_category: 'Engagement',
            event_label: location.pathname,
            value: scrollDepth
          });
        }
      }
    };

    const handleBeforeUnload = () => {
      const timeSpent = Math.round((Date.now() - timeOnPage) / 1000);
      
      if (typeof window !== 'undefined' && typeof gtag !== 'undefined' && timeSpent > 5) {
        gtag('event', 'time_on_page', {
          event_category: 'Engagement',
          event_label: location.pathname,
          value: timeSpent
        });
      }
    };

    window.addEventListener('scroll', trackScrollDepth, { passive: true });
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('scroll', trackScrollDepth);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [location.pathname]);

  return null;
};

export default SEOAnalytics;
