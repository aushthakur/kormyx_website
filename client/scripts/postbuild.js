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

// 1. Copy index.html to 404.html (fallback for static hosting like Render)
fs.writeFileSync(path.join(distDir, '404.html'), indexHtml, 'utf8');
console.log('✓ Created dist/404.html');

// Pre-rendered HTML content for crawlers like Facebook/Meta that do not execute JavaScript
const privacyHtmlContent = `
  <div style="background-color: #050505; color: #ffffff; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 60px 24px;">
    <div style="max-width: 900px; margin: 0 auto; line-height: 1.6;">
      <div style="display: inline-block; padding: 4px 12px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px;">
        Trust &amp; Transparency
      </div>
      <h1 style="font-size: 38px; font-weight: 300; margin-bottom: 12px;">Privacy <span style="font-weight: 600;">Policy</span></h1>
      <p style="color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 32px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px;">
        Last Updated: November 2026 &bull; Applies to: kormyx.com &amp; all Kormyx Client Services
      </p>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">1. Introduction &amp; Overview</h2>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 12px;">
          Welcome to <strong>Kormyx</strong> ("we", "our", "us", or "Company"). Kormyx provides high-performance technical engineering, custom software and SaaS development, web applications, and data-driven digital growth services.
        </p>
        <p style="color: rgba(255,255,255,0.7);">
          We respect your privacy and are committed to protecting your personal data. This Privacy Policy details how we collect, process, store, and safeguard your information when you visit kormyx.com, use our services, or interact with our applications.
        </p>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">2. Information We Collect</h2>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 12px;">We collect information that you directly provide to us and information collected automatically:</p>
        <ul style="color: rgba(255,255,255,0.7); margin-left: 20px; margin-bottom: 12px;">
          <li><strong>Contact Information:</strong> Name, professional email address, phone number, and company name.</li>
          <li><strong>Project Specifications:</strong> Scope briefs, technical requirements, and consultation notes.</li>
          <li><strong>Device &amp; Usage Data:</strong> IP address, browser type, referral URLs, and interactions on our website.</li>
        </ul>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">3. How We Use Your Information</h2>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 12px;">
          We process information to deliver software development services, coordinate discovery sessions, invoice for contracted milestones, improve platform reliability, and adhere to statutory legal obligations.
        </p>
        <p style="color: #ffffff; font-weight: 500;">
          We never sell, rent, monetize, or trade your personal information or client project assets to third parties.
        </p>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">4. User Rights &amp; Data Deletion (Facebook / Meta Platform Compliance)</h2>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 12px;">
          You have the right to request access to, rectification of, or complete erasure of your personal data stored by Kormyx.
        </p>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 12px;">
          <strong>Data Deletion Request Instructions:</strong> If you wish to delete your user account, data provided via contact forms, or data linked through third-party platform integrations (including Facebook/Meta authentication), please email <a href="mailto:privacy@kormyx.com" style="color: #60a5fa; text-decoration: underline;">privacy@kormyx.com</a> with the subject line <em>"Data Deletion Request"</em>. We will process and confirm deletion within 30 business days.
        </p>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">5. Contact &amp; Grievance Office</h2>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 8px;"><strong>Organization:</strong> Kormyx Technologies / Kormyx Inc.</p>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 8px;"><strong>Email:</strong> <a href="mailto:privacy@kormyx.com" style="color: #60a5fa;">privacy@kormyx.com</a> | <a href="mailto:contact@kormyx.com" style="color: #60a5fa;">contact@kormyx.com</a></p>
        <p style="color: rgba(255,255,255,0.7);"><strong>Location:</strong> Delhi NCR / Gurugram, India</p>
      </section>
    </div>
  </div>
`;

const termsHtmlContent = `
  <div style="background-color: #050505; color: #ffffff; min-height: 100vh; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; padding: 60px 24px;">
    <div style="max-width: 900px; margin: 0 auto; line-height: 1.6;">
      <div style="display: inline-block; padding: 4px 12px; border-radius: 9999px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px;">
        Legal Agreement
      </div>
      <h1 style="font-size: 38px; font-weight: 300; margin-bottom: 12px;">Terms of <span style="font-weight: 600;">Service</span></h1>
      <p style="color: rgba(255,255,255,0.6); font-size: 14px; margin-bottom: 32px; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px;">
        Last Updated: November 2026 &bull; Applies to: All Kormyx Engagements, Contracts &amp; Platforms
      </p>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">1. Acceptance of Terms</h2>
        <p style="color: rgba(255,255,255,0.7);">
          By accessing kormyx.com, entering into a Statement of Work (SOW), or utilizing Kormyx services, you agree to be bound by these Terms of Service.
        </p>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">2. Services &amp; Deliverable Ownership</h2>
        <p style="color: rgba(255,255,255,0.7); margin-bottom: 12px;">
          Upon full payment of all applicable invoices, Client retains 100% intellectual property ownership of custom software, design assets, and source code authored for their project.
        </p>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">3. Confidentiality</h2>
        <p style="color: rgba(255,255,255,0.7);">
          All proprietary client information, repositories, trade secrets, and non-public data are protected under mutual confidentiality terms.
        </p>
      </section>

      <section style="margin-bottom: 32px; background: #0A0A0A; border: 1px solid rgba(255,255,255,0.1); border-radius: 8px; padding: 24px;">
        <h2 style="font-size: 20px; font-weight: 600; margin-bottom: 12px;">4. Legal Notices</h2>
        <p style="color: rgba(255,255,255,0.7);">
          Organization: Kormyx Technologies / Kormyx Inc.<br/>
          Email: <a href="mailto:legal@kormyx.com" style="color: #60a5fa;">legal@kormyx.com</a> | <a href="mailto:contact@kormyx.com" style="color: #60a5fa;">contact@kormyx.com</a><br/>
          Location: Delhi NCR / Gurugram, India
        </p>
      </section>
    </div>
  </div>
`;

// Helper to customize HTML for specific pages so crawlers see proper meta and body
function createCustomPageHtml({ title, description, url, bodyContent }) {
  let customized = indexHtml;

  // Replace Title
  customized = customized.replace(/<title>.*?<\/title>/i, `<title>${title}</title>`);

  // Replace Meta Title
  customized = customized.replace(
    /<meta\s+name=["']title["']\s+content=["'].*?["']\s*\/?>/i,
    `<meta name="title" content="${title}" />`
  );

  // Replace Meta Description
  customized = customized.replace(
    /<meta\s+name=["']description["']\s+content=["'].*?["']\s*\/?>/i,
    `<meta name="description" content="${description}" />`
  );

  // Replace OG Tags
  customized = customized.replace(
    /<meta\s+property=["']og:title["']\s+content=["'].*?["']\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`
  );
  customized = customized.replace(
    /<meta\s+property=["']og:description["']\s+content=["'].*?["']\s*\/?>/i,
    `<meta property="og:description" content="${description}" />`
  );
  customized = customized.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/i,
    `<meta property="og:url" content="${url}" />`
  );

  // Inject content inside root so bots that don't execute JS read full content
  customized = customized.replace(
    /<div id=["']root["']>\s*<\/div>/i,
    `<div id="root">${bodyContent}</div>`
  );

  return customized;
}

const privacyCustomHtml = createCustomPageHtml({
  title: 'Privacy Policy | Kormyx',
  description: 'Kormyx Privacy Policy: Read our commitment to user privacy, data security, transparent data processing, and user data deletion procedures.',
  url: 'https://www.kormyx.com/privacy-policy',
  bodyContent: privacyHtmlContent
});

const termsCustomHtml = createCustomPageHtml({
  title: 'Terms of Service | Kormyx',
  description: 'Review the Terms of Service governing engagements, software engineering, deliverables, IP ownership, and consulting services with Kormyx.',
  url: 'https://www.kormyx.com/terms-of-service',
  bodyContent: termsHtmlContent
});

// 2. Generate Privacy Policy files
['privacy-policy', 'privacy'].forEach((route) => {
  const targetDir = path.join(distDir, route);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'index.html'), privacyCustomHtml, 'utf8');
  console.log(`✓ Created dist/${route}/index.html (with pre-rendered HTML & meta)`);
});
fs.writeFileSync(path.join(distDir, 'privacy.html'), privacyCustomHtml, 'utf8');
console.log('✓ Created dist/privacy.html');

// 3. Generate Terms of Service files
['terms-of-service', 'terms'].forEach((route) => {
  const targetDir = path.join(distDir, route);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'index.html'), termsCustomHtml, 'utf8');
  console.log(`✓ Created dist/${route}/index.html (with pre-rendered HTML & meta)`);
});
fs.writeFileSync(path.join(distDir, 'terms.html'), termsCustomHtml, 'utf8');
console.log('✓ Created dist/terms.html');

// 4. Other core static routes
const generalRoutes = [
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

generalRoutes.forEach((route) => {
  const targetDir = path.join(distDir, route);
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  fs.writeFileSync(path.join(targetDir, 'index.html'), indexHtml, 'utf8');
  console.log(`✓ Created dist/${route}/index.html`);
});

console.log('✅ Post-build static routing setup completed successfully.');
