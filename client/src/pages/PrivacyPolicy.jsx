import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { 
  Shield, 
  Lock, 
  Eye, 
  FileText, 
  Database, 
  Globe, 
  UserCheck, 
  Bell, 
  Mail,
  CheckCircle2
} from 'lucide-react';

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const keyPrinciples = [
    {
      icon: Shield,
      title: "Zero Data Selling",
      description: "We never monetize or sell your personal details, project data, or intellectual property to third parties."
    },
    {
      icon: Lock,
      title: "Enterprise Encryption",
      description: "All client communication, credentials, and data are encrypted with industry-standard protocols both in transit and at rest."
    },
    {
      icon: UserCheck,
      title: "Granular Control",
      description: "You retain full control over your personal information, with rights to inspect, update, export, or permanently erase it."
    }
  ];

  const sections = [
    {
      id: "introduction",
      title: "1. Introduction & Overview",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Welcome to <strong className="text-white font-medium">Kormyx</strong> ("we", "our", "us", or "Company"). Kormyx provides elite technology engineering, custom software &amp; SaaS development, web applications, mobile development, and data-driven digital growth services.
          </p>
          <p className="text-white/70 leading-relaxed mb-4">
            We value your trust and are deeply committed to protecting your personal data, privacy, and sensitive commercial information. This Privacy Policy details how we collect, process, store, and safeguard your information when you visit our website (<a href="https://kormyx.com" className="text-white underline underline-offset-4 hover:text-white/80">kormyx.com</a>), engage our services, communicate with our team, or utilize our proprietary client tools.
          </p>
          <p className="text-white/70 leading-relaxed">
            By accessing our platform or engaging our services, you acknowledge that you have read and understood the practices described in this policy.
          </p>
        </>
      )
    },
    {
      id: "information-we-collect",
      title: "2. Information We Collect",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Depending on how you interact with Kormyx, we collect information in three primary categories:
          </p>
          <div className="space-y-4 mb-4">
            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg">
              <h4 className="text-white font-medium text-base mb-2">A. Information You Voluntarily Provide</h4>
              <ul className="list-disc list-inside space-y-1.5 text-white/70 text-sm">
                <li><strong>Contact Details:</strong> Name, professional email address, phone number, and physical office or company address.</li>
                <li><strong>Project Briefs &amp; Technical Requirements:</strong> Scope documents, architecture goals, feature specifications, and business challenges shared during consultations or RFP processes.</li>
                <li><strong>Consultation &amp; Scheduling Info:</strong> Time slots, session notes, and communication history submitted through our scheduling portal.</li>
                <li><strong>Billing &amp; Invoicing Information:</strong> Business registration numbers (e.g., GST/VAT/EIN), tax IDs, company entity name, and billing addresses (credit card transactions are handled by accredited PCI-DSS compliant third-party processors).</li>
              </ul>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg">
              <h4 className="text-white font-medium text-base mb-2">B. Information Collected Automatically</h4>
              <ul className="list-disc list-inside space-y-1.5 text-white/70 text-sm">
                <li><strong>Log &amp; Device Information:</strong> IP address, browser type, operating system, device identifiers, and network connection characteristics.</li>
                <li><strong>Telemetry &amp; Usage Patterns:</strong> Time spent per page, referral URLs, navigation paths, feature interactions, and clickstream metrics to improve user interface performance.</li>
                <li><strong>Cookies &amp; Local Storage:</strong> Small text files that retain session state and analytical insights (refer to Section 5 below).</li>
              </ul>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg">
              <h4 className="text-white font-medium text-base mb-2">C. Client Code &amp; Proprietary Repositories</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                When engaged for bespoke software engineering, our engineers may receive access to client repositories, API credentials, or cloud sandbox environments. All such technical assets are governed strictly by executed Non-Disclosure Agreements (NDAs) and Master Service Agreements (MSAs) and are never accessed for non-service purposes.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: "how-we-use",
      title: "3. How We Use Your Information",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            We process collected information solely for legitimate, transparent, and defined business purposes, including:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-white/70 text-sm mb-4">
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Delivering and scaling software engineering, design, and growth marketing services</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Scheduling discovery sessions, sprint demos, and technical reviews</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Processing statements of work (SOWs), contracts, invoices, and accounting records</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Diagnosing server latency, security anomalies, and platform vulnerabilities</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Delivering targeted technical updates, release notes, and relevant agency news (with opt-out at any time)</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Complying with statutory, tax, regulatory, and corporate legal obligations</span>
            </li>
          </ul>
        </>
      )
    },
    {
      id: "legal-basis",
      title: "4. Legal Grounds for Processing",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Depending on your jurisdiction (including the EU GDPR, UK GDPR, and India's Digital Personal Data Protection Act - DPDP), we process your personal data under the following lawful bases:
          </p>
          <div className="space-y-3 text-white/70 text-sm">
            <p><strong>Performance of a Contract:</strong> When processing is necessary to execute project agreements, deliverables, and service obligations.</p>
            <p><strong>Consent:</strong> When you have explicitly opted into newsletters, questionnaires, or non-essential cookies.</p>
            <p><strong>Legitimate Interests:</strong> To improve our engineering systems, secure our digital properties, safeguard against fraud, and maintain client relationships.</p>
            <p><strong>Legal Compliance:</strong> Where required by applicable corporate laws, financial regulations, or court orders.</p>
          </div>
        </>
      )
    },
    {
      id: "cookies",
      title: "5. Cookies & Analytical Technologies",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            We use essential and performance cookies to maintain site functionality, measure aggregate audience metrics, and optimize load speeds.
          </p>
          <div className="space-y-3 text-white/70 text-sm">
            <p><strong>Strictly Necessary:</strong> Essential for page routing, accessibility preferences, and security tokens.</p>
            <p><strong>Performance &amp; Analytics:</strong> Aggregated, anonymized statistics via privacy-respecting analytics engines to identify popular articles and platform response times.</p>
          </div>
          <p className="text-white/70 leading-relaxed mt-4">
            You may adjust your browser settings to reject or delete cookies at any time. Doing so will not prevent you from using the majority of our platform's capabilities.
          </p>
        </>
      )
    },
    {
      id: "third-party-sharing",
      title: "6. Data Sharing & Third-Party Disclosures",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            <strong className="text-white">We never sell, rent, or trade your personal information.</strong> We disclose information strictly on a need-to-know basis to vetted service partners that help us operate:
          </p>
          <ul className="list-disc list-inside space-y-2 text-white/70 text-sm">
            <li><strong>Infrastructure &amp; Cloud Hosts:</strong> Vercel, AWS, Google Cloud, and Cloudflare providing secure hosting, DNS routing, and CDN caching.</li>
            <li><strong>Analytics &amp; Performance:</strong> Anonymous monitoring tools used to track performance metrics and diagnose application crashes.</li>
            <li><strong>Transactional Communication:</strong> Secure email relay providers (e.g. Resend, SendGrid) used to transmit project confirmation emails and service alerts.</li>
            <li><strong>Legal Requirements:</strong> Law enforcement or judicial bodies only when mandated under binding judicial order, warrant, or statutory compliance.</li>
          </ul>
        </>
      )
    },
    {
      id: "data-retention",
      title: "7. Data Security & Retention Schedules",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            We enforce strict technical and organizational defenses: TLS 1.3 in-transit encryption, role-based access restrictions (RBAC), multi-factor authentication (MFA) for all agency staff, and regular automated dependency audits.
          </p>
          <p className="text-white/70 leading-relaxed">
            We retain personal information only for as long as required to fulfill the operational purposes set forth herein, sustain active service contracts, or satisfy statutory tax and financial retention laws (typically 5 to 7 years for commercial billing records). Once the retention threshold expires, records are securely shredded or irreversibly anonymized.
          </p>
        </>
      )
    },
    {
      id: "user-rights",
      title: "8. Your Privacy Rights",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Depending on your geographical location, you hold guaranteed rights regarding your personal information:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-white/70 text-sm">
            <li className="p-3 bg-white/[0.02] border border-white/5 rounded">
              <strong className="text-white block mb-1">Right to Access</strong>
              Request a comprehensive copy of all personal records we maintain on file.
            </li>
            <li className="p-3 bg-white/[0.02] border border-white/5 rounded">
              <strong className="text-white block mb-1">Right to Rectification</strong>
              Instruct us to correct outdated, incomplete, or inaccurate personal information.
            </li>
            <li className="p-3 bg-white/[0.02] border border-white/5 rounded">
              <strong className="text-white block mb-1">Right to Erasure ("Right to be Forgotten")</strong>
              Request complete deletion of your data when retention is no longer legally mandated.
            </li>
            <li className="p-3 bg-white/[0.02] border border-white/5 rounded">
              <strong className="text-white block mb-1">Right to Portability</strong>
              Obtain your provided data in a structured, commonly utilized, machine-readable format.
            </li>
          </ul>
          <p className="text-white/70 leading-relaxed mt-4">
            To exercise any of these privileges, contact our data compliance desk at <a href="mailto:privacy@kormyx.com" className="text-white underline underline-offset-4">privacy@kormyx.com</a>. We verify identity and respond within 30 business days without any fee.
          </p>
        </>
      )
    },
    {
      id: "international-transfers",
      title: "9. International Data Transfers",
      content: (
        <>
          <p className="text-white/70 leading-relaxed">
            Because Kormyx serves global enterprise clientele, information may be transferred, processed, and stored on secure cloud clusters in India, the United States, and the European Union. Whenever cross-border transfers occur, we safeguard data through Standard Contractual Clauses (SCCs) and rigorous third-party data processing agreements.
          </p>
        </>
      )
    },
    {
      id: "policy-updates",
      title: "10. Changes to This Policy",
      content: (
        <>
          <p className="text-white/70 leading-relaxed">
            We reserve the right to revise this Privacy Policy periodically to reflect emerging engineering features, regulatory mandates, or altered operational requirements. Material changes will be accompanied by an updated "Last Updated" date at the top of this document and, where practicable, a direct advisory on our homepage or via client communication channels.
          </p>
        </>
      )
    },
    {
      id: "contact",
      title: "11. Contact & Grievance Officer",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            If you have questions, feedback, or grievances concerning our privacy protocols, or if you wish to exercise your data rights, please reach out to our team:
          </p>
          <div className="bg-white/[0.03] border border-white/10 p-6 rounded-lg space-y-2 text-sm text-white/80">
            <p><strong className="text-white">Organization:</strong> Kormyx Technologies / Kormyx Inc.</p>
            <p><strong className="text-white">Attention:</strong> Privacy Officer &amp; Compliance Team</p>
            <p><strong className="text-white">Email:</strong> <a href="mailto:privacy@kormyx.com" className="text-white underline underline-offset-4">privacy@kormyx.com</a> or <a href="mailto:contact@kormyx.com" className="text-white underline underline-offset-4">contact@kormyx.com</a></p>
            <p><strong className="text-white">Regional Office:</strong> Delhi NCR / Gurugram, India</p>
            <p><strong className="text-white">Response Time:</strong> Within 48 hours for general inquiries, 30 days for formal statutory requests.</p>
          </div>
        </>
      )
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-white/20">
      <SEO 
        title="Privacy Policy | Kormyx"
        description="Learn how Kormyx collects, processes, protects, and manages your personal and business data. Read our commitment to security, transparency, and data privacy."
        canonicalUrl="/privacy-policy"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Legal", url: "#" },
          { name: "Privacy Policy", url: "/privacy-policy" }
        ]}
      />
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Header Hero */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 mb-16 text-left animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <Shield size={14} className="text-white/80" />
            <span className="text-xs font-semibold tracking-widest text-gray-300 uppercase">Trust &amp; Transparency</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-6 text-left">
            Privacy <span className="text-white font-medium">Policy</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-3xl font-light leading-relaxed text-left mb-6">
            At Kormyx, transparency is foundational to how we build software and scale businesses. This policy outlines how we handle, protect, and respect your data across all digital touchpoints.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-white/50 border-t border-white/10 pt-6">
            <span>Last Updated: November 2026</span>
            <span>•</span>
            <span>Applies to: kormyx.com &amp; all Kormyx Client Services</span>
          </div>
        </section>

        {/* Core Guarantees Banner */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {keyPrinciples.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <div 
                  key={index} 
                  className="bg-[#0A0A0A] border border-white/10 p-6 md:p-8 rounded-lg text-left transition-colors duration-300 hover:border-white/20"
                >
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                    <Icon className="text-white" size={22} />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{principle.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed font-light">{principle.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Policy Content */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Table of contents sidebar on large screens */}
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-28 bg-[#0A0A0A] border border-white/10 p-6 rounded-lg text-left">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10 text-white font-medium text-sm">
                  <FileText size={16} />
                  <span>Contents</span>
                </div>
                <nav className="space-y-2">
                  {sections.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="block text-xs text-white/60 hover:text-white transition-colors py-1 truncate"
                    >
                      {sec.title}
                    </a>
                  ))}
                </nav>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <p className="text-xs text-white/50 mb-3">Have questions regarding privacy?</p>
                  <a
                    href="mailto:privacy@kormyx.com"
                    className="inline-flex items-center gap-2 text-xs text-white bg-white/10 hover:bg-white/20 px-3 py-2 rounded transition-colors w-full justify-center font-medium"
                  >
                    <Mail size={14} />
                    <span>Contact Privacy Desk</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Policy Sections */}
            <div className="lg:col-span-8 space-y-12 text-left">
              {sections.map((section) => (
                <article 
                  key={section.id} 
                  id={section.id} 
                  className="bg-[#0A0A0A] border border-white/10 p-8 md:p-10 rounded-lg scroll-mt-28"
                >
                  <h2 className="text-xl md:text-2xl font-medium text-white mb-6 pb-4 border-b border-white/10">
                    {section.title}
                  </h2>
                  <div className="text-sm md:text-base">
                    {section.content}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
