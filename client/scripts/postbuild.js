import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const indexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(indexPath)) {
  console.error('Error: index.html not found in dist directory.');
  process.exit(1);
}

const indexHtml = fs.readFileSync(indexPath, 'utf8');

// 1. Copy index.html to 404.html (Render static host serves 404.html for any unmatched route)
fs.writeFileSync(path.join(distDir, '404.html'), indexHtml, 'utf8');
console.log('✓ Created dist/404.html');

// 2. List of core static routes to generate directory index.html files
// This guarantees HTTP 200 clean URL resolution directly from static storage
const staticRoutes = [
  'privacy-policy',
  'privacy',
  'terms-of-service',
  'terms',
  'company/about',
  'schedule',
  'blog',
  'services/saas-development',
  'services/website-development',
  'services/app-development',
  'services/brand-positioning',
  'services/content-creation',
  'services/digital-marketing',
  'services/paid-ads-seo',
  'locations',
  'locations/delhi-ncr'
];

staticRoutes.forEach((route) => {
  const targetDir = path.join(distDir, route);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'index.html'), indexHtml, 'utf8');
  console.log(`✓ Created dist/${route}/index.html`);
});

console.log('✅ Post-build static routing setup completed successfully.');
