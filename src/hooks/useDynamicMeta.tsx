
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface MetaData {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  canonicalUrl?: string;
  structuredData?: object;
}

export const useDynamicMeta = (metaData: MetaData) => {
  const location = useLocation();

  useEffect(() => {
    // Update document title
    document.title = metaData.title;

    // Function to update or create meta tag
    const updateMetaTag = (selector: string, content: string, attribute = 'content') => {
      let element = document.querySelector(selector) as HTMLMetaElement;
      if (element) {
        element.setAttribute(attribute, content);
      } else {
        element = document.createElement('meta');
        if (selector.includes('property=')) {
          const property = selector.match(/property="([^"]+)"/)?.[1];
          if (property) element.setAttribute('property', property);
        } else if (selector.includes('name=')) {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) element.setAttribute('name', name);
        }
        element.setAttribute(attribute, content);
        document.head.appendChild(element);
      }
    };

    // Update canonical URL
    const updateCanonicalUrl = (url: string) => {
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (canonical) {
        canonical.href = url;
      } else {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        canonical.href = url;
        document.head.appendChild(canonical);
      }
    };

    // Update structured data
    const updateStructuredData = (data: object) => {
      let script = document.querySelector('script[type="application/ld+json"]') as HTMLScriptElement;
      if (script) {
        script.textContent = JSON.stringify(data);
      } else {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
      }
    };

    // Update basic meta tags
    updateMetaTag('meta[name="title"]', metaData.title);
    updateMetaTag('meta[name="description"]', metaData.description);
    if (metaData.keywords) {
      updateMetaTag('meta[name="keywords"]', metaData.keywords);
    }

    // Update Open Graph tags
    updateMetaTag('meta[property="og:title"]', metaData.ogTitle || metaData.title);
    updateMetaTag('meta[property="og:description"]', metaData.ogDescription || metaData.description);
    updateMetaTag('meta[property="og:type"]', 'website');
    if (metaData.ogImage) {
      updateMetaTag('meta[property="og:image"]', metaData.ogImage);
      updateMetaTag('meta[property="og:image:secure_url"]', metaData.ogImage);
      updateMetaTag('meta[property="og:image:width"]', '1200');
      updateMetaTag('meta[property="og:image:height"]', '630');
      updateMetaTag('meta[property="og:image:type"]', 'image/png');
    }
    if (metaData.ogUrl) {
      updateMetaTag('meta[property="og:url"]', metaData.ogUrl);
    }
    updateMetaTag('meta[property="og:site_name"]', 'Honest AI');
    updateMetaTag('meta[property="og:locale"]', 'en_US');

    // Update Twitter Card tags
    updateMetaTag('meta[name="twitter:card"]', 'summary_large_image');
    updateMetaTag('meta[name="twitter:title"]', metaData.twitterTitle || metaData.title);
    updateMetaTag('meta[name="twitter:description"]', metaData.twitterDescription || metaData.description);
    updateMetaTag('meta[name="twitter:site"]', '@honestai');
    updateMetaTag('meta[name="twitter:creator"]', '@honestai');
    if (metaData.ogImage) {
      updateMetaTag('meta[name="twitter:image"]', metaData.ogImage);
    }

    // Update SEO meta tags
    updateMetaTag('meta[name="robots"]', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMetaTag('meta[name="googlebot"]', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMetaTag('meta[name="author"]', 'Honest AI');

    // Update canonical URL
    if (metaData.canonicalUrl) {
      updateCanonicalUrl(metaData.canonicalUrl);
    }

    // Update structured data
    if (metaData.structuredData) {
      updateStructuredData(metaData.structuredData);
    }

    // Log for debugging
    console.log('SEO meta tags updated for:', location.pathname, metaData.title);
    console.log('Current OG image:', document.querySelector('meta[property="og:image"]')?.getAttribute('content'));
    console.log('Current OG title:', document.querySelector('meta[property="og:title"]')?.getAttribute('content'));
    console.log('Current canonical URL:', document.querySelector('link[rel="canonical"]')?.getAttribute('href'));
  }, [metaData, location.pathname]);
};
