import fs from 'fs';
import path from 'path';

const SITE_URL = "https://thequeensofcleanmo.site";

function generateSitemap() {
  const sitemapHeader = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`;

  const sitemapFooter = `</urlset>`;

  const staticRoutes = [
    { loc: "/", priority: "1.0", changefreq: "weekly" },
    { loc: "/about", priority: "0.8", changefreq: "monthly" },
    { loc: "/contact", priority: "0.8", changefreq: "monthly" },
    { loc: "/faqs", priority: "0.7", changefreq: "monthly" },
    { loc: "/service-areas", priority: "0.7", changefreq: "monthly" },
  ];

  const serviceAreaPagePath = path.join(process.cwd(), 'src/components/ServiceAreaPage.tsx');
  const serviceAreaContent = fs.readFileSync(serviceAreaPagePath, 'utf8');

  // Extract keys like "st-francois", "belgrade", etc.
  // Look for: "location-id": {
  const regex = /"([a-z0-9-]+)": \{/g;
  let match;
  const serviceAreas: string[] = [];
  
  while ((match = regex.exec(serviceAreaContent)) !== null) {
    serviceAreas.push(match[1]);
  }

  let sitemapContent = sitemapHeader;
  const lastmod = new Date().toISOString().split('T')[0];

  staticRoutes.forEach(route => {
    sitemapContent += `  <url>
    <loc>${SITE_URL}${route.loc === '/' ? '' : route.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>
`;
  });

  serviceAreas.forEach(area => {
    sitemapContent += `  <url>
    <loc>${SITE_URL}/#/service-area/${area}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`;
  });

  sitemapContent += sitemapFooter;

  fs.writeFileSync(path.join(process.cwd(), 'public/sitemap.xml'), sitemapContent);
  console.log('Sitemap generated successfully in public/sitemap.xml');
}

generateSitemap();
