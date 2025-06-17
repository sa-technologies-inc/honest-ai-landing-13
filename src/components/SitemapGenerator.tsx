
import { useEffect } from 'react';

const SitemapGenerator = () => {
  useEffect(() => {
    // Generate sitemap data
    const sitemapData = {
      urlset: {
        '@xmlns': 'http://www.sitemaps.org/schemas/sitemap/0.9',
        '@xmlns:xsi': 'http://www.w3.org/2001/XMLSchema-instance',
        '@xsi:schemaLocation': 'http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd',
        url: [
          {
            loc: 'https://www.honestai.us/',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'weekly',
            priority: '1.0'
          },
          {
            loc: 'https://www.honestai.us/solutions',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'weekly',
            priority: '0.9'
          },
          {
            loc: 'https://www.honestai.us/case-studies',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'weekly',
            priority: '0.9'
          },
          {
            loc: 'https://www.honestai.us/white-papers',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'weekly',
            priority: '0.8'
          },
          {
            loc: 'https://www.honestai.us/contact',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.8'
          },
          {
            loc: 'https://www.honestai.us/partnerships',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/teams',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/blogs',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'daily',
            priority: '0.8'
          },
          // Industry pages
          {
            loc: 'https://www.honestai.us/industries/banking',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/industries/insurance',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/industries/manufacturing',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/industries/pharmaceuticals',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/industries/retail',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          {
            loc: 'https://www.honestai.us/industries/government',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.7'
          },
          // Case study pages
          {
            loc: 'https://www.honestai.us/case-studies/virtual-assistant-banking',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.6'
          },
          {
            loc: 'https://www.honestai.us/case-studies/insurance-claims-automation',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.6'
          },
          {
            loc: 'https://www.honestai.us/case-studies/manufacturing-data-insights',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.6'
          },
          {
            loc: 'https://www.honestai.us/case-studies/retail-mlops-platform',
            lastmod: new Date().toISOString().split('T')[0],
            changefreq: 'monthly',
            priority: '0.6'
          }
        ]
      }
    };

    console.log('Sitemap data generated:', sitemapData);
  }, []);

  return null;
};

export default SitemapGenerator;
