// Script to generate complete, validated sitemap.xml for Kormyx
// Run via: node scripts/generate-sitemap.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://kormyx.com';
const TODAY = new Date().toISOString().split('T')[0];

// Import data
import { CITIES, SERVICES } from '../src/data/locationsData.js';
import { blogData } from '../src/data/blogData.js';

const urls = [];

// Helper to add URL
function addUrl(loc, priority = '0.8', changefreq = 'weekly', lastmod = TODAY) {
  urls.push({
    loc: `${BASE_URL}${loc.startsWith('/') ? loc : `/${loc}`}`,
    lastmod,
    changefreq,
    priority
  });
}

// 1. Core Pages
addUrl('/', '1.0', 'daily');
addUrl('/company/about', '0.8', 'monthly');
addUrl('/privacy-policy', '0.7', 'monthly');
addUrl('/terms-of-service', '0.7', 'monthly');
addUrl('/schedule', '0.9', 'monthly');
addUrl('/blog', '0.9', 'weekly');

// 2. Service Pages
addUrl('/services/saas-development', '0.9', 'monthly');
addUrl('/services/website-development', '0.9', 'monthly');
addUrl('/services/app-development', '0.9', 'monthly');
addUrl('/services/digital-marketing', '0.8', 'monthly');
addUrl('/services/brand-positioning', '0.8', 'monthly');
addUrl('/services/paid-ads-seo', '0.9', 'monthly');
addUrl('/services/content-creation', '0.8', 'monthly');

// 3. Blog Articles
Object.keys(blogData).forEach((id) => {
  addUrl(`/blog/${id}`, '0.7', 'monthly');
});

// 4. Master Location Hubs
addUrl('/locations', '0.95', 'weekly');
addUrl('/locations/delhi-ncr', '0.95', 'weekly');

// 5. City Hubs & Service-in-City Pages
Object.keys(CITIES).forEach((citySlug) => {
  const isDelhiNcr = CITIES[citySlug].region === 'delhi-ncr';
  // City Hub
  addUrl(`/locations/${citySlug}`, isDelhiNcr ? '0.85' : '0.8', 'weekly');

  // Each Service in City
  Object.keys(SERVICES).forEach((serviceSlug) => {
    addUrl(`/locations/${citySlug}/${serviceSlug}`, isDelhiNcr ? '0.85' : '0.75', 'monthly');
  });
});

// Build XML
const xmlLines = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
];

urls.forEach((item) => {
  xmlLines.push('  <url>');
  xmlLines.push(`    <loc>${item.loc}</loc>`);
  xmlLines.push(`    <lastmod>${item.lastmod}</lastmod>`);
  xmlLines.push(`    <changefreq>${item.changefreq}</changefreq>`);
  xmlLines.push(`    <priority>${item.priority}</priority>`);
  xmlLines.push('  </url>');
});

xmlLines.push('</urlset>');
xmlLines.push('');

const outputPath = path.resolve(__dirname, '../public/sitemap.xml');
fs.writeFileSync(outputPath, xmlLines.join('\n'), 'utf8');

console.log(`✅ Successfully generated sitemap.xml with ${urls.length} URLs at: ${outputPath}`);
