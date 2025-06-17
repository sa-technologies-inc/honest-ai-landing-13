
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

    // Update basic meta tags
    updateMetaTag('meta[name="title"]', metaData.title);
    updateMetaTag('meta[name="description"]', metaData.description);
    if (metaData.keywords) {
      updateMetaTag('meta[name="keywords"]', metaData.keywords);
    }

    // Update Open Graph tags
    updateMetaTag('meta[property="og:title"]', metaData.ogTitle || metaData.title);
    updateMetaTag('meta[property="og:description"]', metaData.ogDescription || metaData.description);
    if (metaData.ogImage) {
      updateMetaTag('meta[property="og:image"]', metaData.ogImage);
      updateMetaTag('meta[property="og:image:secure_url"]', metaData.ogImage);
    }
    if (metaData.ogUrl) {
      updateMetaTag('meta[property="og:url"]', metaData.ogUrl);
    }

    // Update Twitter Card tags
    updateMetaTag('meta[property="twitter:title"]', metaData.twitterTitle || metaData.title);
    updateMetaTag('meta[property="twitter:description"]', metaData.twitterDescription || metaData.description);
    if (metaData.ogImage) {
      updateMetaTag('meta[property="twitter:image"]', metaData.ogImage);
    }
    if (metaData.ogUrl) {
      updateMetaTag('meta[property="twitter:url"]', metaData.ogUrl);
    }

    // Update canonical URL
    if (metaData.canonicalUrl) {
      updateCanonicalUrl(metaData.canonicalUrl);
    }

    // Log for debugging
    console.log('Meta tags updated for:', location.pathname, metaData.title);
    console.log('Current OG image:', document.querySelector('meta[property="og:image"]')?.getAttribute('content'));
    console.log('Current OG title:', document.querySelector('meta[property="og:title"]')?.getAttribute('content'));
  }, [metaData, location.pathname]);
};
