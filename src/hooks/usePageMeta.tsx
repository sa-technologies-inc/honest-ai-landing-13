
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface PageMetaData {
  title: string;
  description: string;
  keywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  canonical?: string;
  robots?: string;
}

const defaultMeta: PageMetaData = {
  title: "Honest AI | Custom AI agents delivered in weeks",
  description: "Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.",
  keywords: "AI agents, custom AI development, enterprise AI solutions, artificial intelligence",
  ogTitle: "Honest AI | Custom AI agents delivered in weeks",
  ogDescription: "Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.",
  ogImage: "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png",
  ogUrl: "https://www.honestai.us/",
  twitterTitle: "Honest AI | Custom AI agents delivered in weeks",
  twitterDescription: "Custom AI agent development with a guarantee of delivery in weeks. No hype, just results.",
  twitterImage: "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png",
  canonical: "https://www.honestai.us/",
  robots: "index, follow"
};

const pageMetaMap: Record<string, PageMetaData> = {
  '/': defaultMeta,
  '/solutions': {
    title: "Custom AI Agents for Real-World Business Needs | Honest AI",
    description: "Explore Honest AI's custom-built AI agents designed for legal, finance, manufacturing, customer ops, and more—powered by real-world examples and screenshots.",
    keywords: "custom AI agents, business AI solutions, AI automation, enterprise AI",
    ogTitle: "Explore Our AI Agent Portfolio | Honest AI Solutions",
    ogDescription: "See how Honest AI delivers powerful, domain-specific agents—from research and retrieval bots to automation and anomaly detection. With real screenshots.",
    ogImage: "https://www.honestai.us/lovable-uploads/87a490f4-b746-465e-b8ae-0ff3a8326f10.png",
    ogUrl: "https://www.honestai.us/solutions",
    canonical: "https://www.honestai.us/solutions"
  },
  '/case-studies': {
    title: "Proven AI Success Stories | Real Implementation Case Studies | Honest AI",
    description: "See real results from our AI implementations. Detailed case studies showing ROI, performance metrics, and transformation outcomes across insurance, manufacturing, retail, and banking sectors with measurable business impact.",
    keywords: "AI case studies, AI implementation success, AI ROI, enterprise AI results",
    ogTitle: "Proven AI Success Stories | Real Implementation Case Studies | Honest AI",
    ogDescription: "Real AI implementation results with measurable ROI. See how companies achieved 40% efficiency gains and millions in cost savings with our custom AI agents across multiple industries.",
    ogImage: "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png",
    ogUrl: "https://www.honestai.us/case-studies",
    canonical: "https://www.honestai.us/case-studies"
  },
  '/contact': {
    title: "Contact Our AI Experts | Free Consultation | Honest AI",
    description: "Ready to transform your business with AI? Contact Honest AI for a free consultation on custom AI agent development, enterprise solutions, and implementation planning.",
    keywords: "AI consultation, contact AI experts, AI development consultation, enterprise AI consultation",
    ogTitle: "Contact Our AI Experts | Free Consultation | Honest AI",
    ogDescription: "Get expert guidance on AI implementation. Free consultation with our enterprise AI specialists to discuss your custom agent requirements and transform your business.",
    ogImage: "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png",
    ogUrl: "https://www.honestai.us/contact",
    canonical: "https://www.honestai.us/contact"
  },
  '/login': {
    title: "Client Login | Access Your AI Dashboard | Honest AI",
    description: "Secure client login portal for Honest AI customers. Access your AI project dashboard, track development progress, view project timelines, and manage your custom AI agent implementations.",
    keywords: "client login, AI dashboard, project management, secure portal",
    ogTitle: "Client Login | Access Your AI Dashboard | Honest AI",
    ogDescription: "Secure client portal for AI project management. Access your dashboard to track development progress, view timelines, and manage your custom AI implementations.",
    ogImage: "https://www.honestai.us/lovable-uploads/b7dcc03e-a721-4439-81cc-53ef51d1342f.png",
    ogUrl: "https://www.honestai.us/login",
    canonical: "https://www.honestai.us/login",
    robots: "noindex, nofollow"
  }
};

export const usePageMeta = () => {
  const location = useLocation();

  const cleanupDuplicateMetaTags = () => {
    // Remove meta tags from style sections
    const styleSections = document.querySelectorAll('style');
    styleSections.forEach(styleEl => {
      const metaTags = styleEl.querySelectorAll('meta');
      metaTags.forEach(meta => {
        console.log('Removing meta tag from style section:', meta);
        meta.remove();
      });
    });
    
    // Remove meta tags from script sections
    const scriptSections = document.querySelectorAll('script');
    scriptSections.forEach(scriptEl => {
      const metaTags = scriptEl.querySelectorAll('meta');
      metaTags.forEach(meta => {
        console.log('Removing meta tag from script section:', meta);
        meta.remove();
      });
    });

    // Remove meta tags from body (they should only be in head)
    const bodyMetaTags = document.body?.querySelectorAll('meta');
    bodyMetaTags?.forEach(meta => {
      console.log('Removing meta tag from body:', meta);
      meta.remove();
    });

    // Clean up any duplicate meta tags in head
    const headMetaTags = document.head.querySelectorAll('meta[name], meta[property]');
    const seen = new Set();
    headMetaTags.forEach(meta => {
      const key = meta.getAttribute('name') || meta.getAttribute('property');
      if (seen.has(key)) {
        console.log('Removing duplicate meta tag from head:', meta);
        meta.remove();
      } else {
        seen.add(key);
      }
    });
  };

  const updateMetaTags = (meta: PageMetaData) => {
    // First clean up any incorrectly placed or duplicate meta tags
    cleanupDuplicateMetaTags();
    
    // Update title
    document.title = meta.title;

    // Helper function to update or create meta tag ONLY in head
    const updateMetaTag = (property: string, content: string, isProperty = false) => {
      const selector = isProperty ? `head meta[property="${property}"]` : `head meta[name="${property}"]`;
      let metaTag = document.querySelector(selector) as HTMLMetaElement;
      
      if (!metaTag) {
        metaTag = document.createElement('meta');
        if (isProperty) {
          metaTag.setAttribute('property', property);
        } else {
          metaTag.setAttribute('name', property);
        }
        // Ensure it's only added to head
        document.head.appendChild(metaTag);
      }
      metaTag.setAttribute('content', content);
    };

    // Update canonical link
    const updateCanonical = (url: string) => {
      let canonicalTag = document.querySelector('head link[rel="canonical"]') as HTMLLinkElement;
      if (!canonicalTag) {
        canonicalTag = document.createElement('link');
        canonicalTag.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalTag);
      }
      canonicalTag.setAttribute('href', url);
    };

    // Update basic meta tags
    updateMetaTag('description', meta.description);
    if (meta.keywords) updateMetaTag('keywords', meta.keywords);
    if (meta.robots) updateMetaTag('robots', meta.robots);

    // Update Open Graph tags
    if (meta.ogTitle) updateMetaTag('og:title', meta.ogTitle, true);
    if (meta.ogDescription) updateMetaTag('og:description', meta.ogDescription, true);
    if (meta.ogImage) updateMetaTag('og:image', meta.ogImage, true);
    if (meta.ogUrl) updateMetaTag('og:url', meta.ogUrl, true);
    updateMetaTag('og:type', 'website', true);

    // Update Twitter tags
    if (meta.twitterTitle) updateMetaTag('twitter:title', meta.twitterTitle);
    if (meta.twitterDescription) updateMetaTag('twitter:description', meta.twitterDescription);
    if (meta.twitterImage) updateMetaTag('twitter:image', meta.twitterImage);
    updateMetaTag('twitter:card', 'summary_large_image');

    // Update canonical
    if (meta.canonical) updateCanonical(meta.canonical);

    // Final cleanup after updates
    setTimeout(() => cleanupDuplicateMetaTags(), 100);
  };

  useEffect(() => {
    const currentPath = location.pathname;
    const meta = pageMetaMap[currentPath] || defaultMeta;
    updateMetaTags(meta);
  }, [location.pathname]);

  return { updateMetaTags };
};
