import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { 
  FileText, 
  Scale, 
  ShieldCheck, 
  Briefcase, 
  CreditCard, 
  Lock, 
  AlertCircle, 
  CheckCircle2, 
  Mail,
  Gavel
} from 'lucide-react';

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const corePillars = [
    {
      icon: Scale,
      title: "Fair & Transparent",
      description: "Clear scopes, honest milestones, and predictable deliverables without hidden surprises."
    },
    {
      icon: ShieldCheck,
      title: "Full IP Ownership",
      description: "Upon settlement of invoices, you own 100% of custom code, design assets, and proprietary systems created for your project."
    },
    {
      icon: Lock,
      title: "Strict Confidentiality",
      description: "All trade secrets, codebases, and product roadmaps are guarded under binding mutual NDA terms."
    }
  ];

  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            These Terms of Service ("Terms", "Agreement") constitute a legally binding agreement between you or the entity you represent ("Client", "User", "you") and <strong className="text-white font-medium">Kormyx Technologies / Kormyx Inc.</strong> ("Kormyx", "we", "us", or "our").
          </p>
          <p className="text-white/70 leading-relaxed mb-4">
            By visiting our website (<a href="https://kormyx.com" className="text-white underline underline-offset-4 hover:text-white/80">kormyx.com</a>), executing a Statement of Work ("SOW"), approving an agency proposal, or utilizing our technical consulting, software engineering, design, and digital marketing services, you acknowledge and agree to be bound by these Terms.
          </p>
          <p className="text-white/70 leading-relaxed">
            If you do not agree with any part of these Terms, you must not access our website or engage our agency services.
          </p>
        </>
      )
    },
    {
      id: "services-sow",
      title: "2. Services & Statements of Work (SOW)",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Kormyx provides high-performance technical engineering and digital growth services, including custom SaaS development, full-stack web engineering, mobile app development, UI/UX design, brand positioning, search engine optimization (SEO), and paid advertising management.
          </p>
          <ul className="list-disc list-inside space-y-2 text-white/70 text-sm mb-4">
            <li><strong>Project Charters &amp; SOWs:</strong> Specific scope of work, technical specifications, timelines, milestones, and project fees will be delineated in individual Statements of Work or service agreements executed between the parties.</li>
            <li><strong>Scope Adjustments:</strong> Any alterations, feature additions, or modifications to project specifications outside the original SOW will be evaluated as Change Orders and may adjust delivery dates and compensation accordingly.</li>
            <li><strong>Engineering Standards:</strong> We engineer software using modern architectural standards, scalable design patterns, and industry-grade development practices.</li>
          </ul>
        </>
      )
    },
    {
      id: "ip-rights",
      title: "3. Intellectual Property Rights & Ownership",
      content: (
        <>
          <div className="space-y-4 mb-4">
            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg">
              <h4 className="text-white font-medium text-base mb-2">A. Client Deliverables &amp; Work Product</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Upon full settlement of all associated invoices and project fees, Kormyx transfers and assigns to Client all right, title, and interest in and to the custom software, user interfaces, branding assets, graphic design, and custom codebase created expressly for the Client under the applicable SOW.
              </p>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg">
              <h4 className="text-white font-medium text-base mb-2">B. Pre-Existing Agency Intellectual Property</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Kormyx retains ownership of all pre-existing software libraries, foundational frameworks, scaffolding tools, recurring components, algorithms, and technical know-how developed independently of the project ("Background IP"). To the extent Background IP is incorporated into client deliverables, Kormyx grants Client a perpetual, royalty-free, non-exclusive license to use and operate said Background IP as part of the delivered system.
              </p>
            </div>

            <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg">
              <h4 className="text-white font-medium text-base mb-2">C. Portfolio &amp; Marketing Attribution</h4>
              <p className="text-white/70 text-sm leading-relaxed">
                Unless explicitly restricted in a signed Non-Disclosure Agreement (NDA), Client grants Kormyx the right to display the Client's logo, project name, screenshots, and public-facing design work in Kormyx's digital portfolio, case studies, and marketing collateral.
              </p>
            </div>
          </div>
        </>
      )
    },
    {
      id: "client-responsibilities",
      title: "4. Client Obligations & Collaboration",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Successful engineering and deployment require agile collaboration. You agree to:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-white/70 text-sm">
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Provide timely feedback, approvals, and required brand or data assets</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Grant necessary administrative access to APIs, repositories, and cloud hosts</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Designate an authorized project lead with decision-making capacity</span>
            </li>
            <li className="flex items-start gap-2 bg-white/[0.02] border border-white/5 p-3 rounded">
              <CheckCircle2 size={16} className="text-white/80 shrink-0 mt-0.5" />
              <span>Ensure all content and media provided to Kormyx do not infringe third-party IP</span>
            </li>
          </ul>
        </>
      )
    },
    {
      id: "payment-terms",
      title: "5. Fees, Billing & Invoicing",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Compensation models, milestone schedules, and payment cadences are detailed in the respective SOW:
          </p>
          <div className="space-y-3 text-white/70 text-sm">
            <p><strong>Payment Schedules:</strong> Projects are commonly structured via milestone releases (e.g. upfront commencement deposit, milestone completion tranches, and final deployment balance) or monthly engineering retainers.</p>
            <p><strong>Net Terms &amp; Due Dates:</strong> Unless otherwise agreed in writing, invoices are payable within 7 to 14 calendar days from receipt.</p>
            <p><strong>Taxes:</strong> All fees are exclusive of applicable taxes (GST, VAT, or local withholdings), which will be added as required by governing statutory regulations.</p>
            <p><strong>Late Payments:</strong> Overdue accounts are subject to a statutory interest charge of 1.5% per month (or the maximum permitted by law), and Kormyx reserves the right to suspend active sprint cycles until outstanding balances are cleared.</p>
          </div>
        </>
      )
    },
    {
      id: "confidentiality",
      title: "6. Confidentiality & Non-Disclosure",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Both parties agree to treat all non-public technical, financial, and business information exchanged during the engagement as strictly confidential.
          </p>
          <p className="text-white/70 leading-relaxed mb-4">
            Each party agrees to safeguard the other's confidential assets with the same standard of care used to protect its own sensitive assets (not less than reasonable care), and shall not disclose such information to third parties without prior written authorization, except to employees, contractors, and legal advisors bound by equivalent confidentiality obligations.
          </p>
          <p className="text-white/70 leading-relaxed">
            Confidentiality obligations survive for a duration of 3 (three) years following project conclusion or contract termination.
          </p>
        </>
      )
    },
    {
      id: "warranties",
      title: "7. Warranties & Disclaimers",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Kormyx warrants that all services will be executed in a professional, workmanlike manner adhering to current industry engineering practices.
          </p>
          <div className="bg-white/[0.02] border border-white/10 p-5 rounded-lg mb-4 text-sm text-white/70 leading-relaxed">
            <strong className="text-white block mb-1">Standard Warranty Period:</strong>
            Unless stated otherwise in your SOW, Kormyx provides a 30-day post-launch warranty period during which we will remediate demonstrable software bugs or defects resulting directly from code authored by our team, at no additional charge.
          </div>
          <p className="text-white/70 leading-relaxed text-sm">
            EXCEPT AS EXPRESSLY SET FORTH HEREIN, ALL DIGITAL ASSETS, WEBSITES, CODE, AND CONSULTING ARE PROVIDED "AS IS" AND "AS AVAILABLE". KORMYX DISCLAIMS ALL OTHER WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR UNINTERRUPTED OPERABILITY WITH FUTURE THIRD-PARTY API UPDATES.
          </p>
        </>
      )
    },
    {
      id: "liability",
      title: "8. Limitation of Liability",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL KORMYX, ITS DIRECTORS, EMPLOYEES, PARTNERS, OR AGENTS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES (INCLUDING LOSS OF PROFITS, REVENUE, GOODWILL, DATA LOSS, OR SYSTEM DOWNTIME) ARISING OUT OF OR IN CONNECTION WITH OUR SERVICES.
          </p>
          <p className="text-white/70 leading-relaxed">
            OUR TOTAL AGGREGATE LIABILITY ARISING FROM OR RELATED TO ANY SOW OR ENGAGEMENT UNDER THESE TERMS SHALL NOT EXCEED THE TOTAL AGGREGATE AMOUNT ACTUALLY PAID BY CLIENT TO KORMYX UNDER THAT SPECIFIC SOW IN THE THREE (3) MONTHS PRECEDING THE CLAIM.
          </p>
        </>
      )
    },
    {
      id: "termination",
      title: "9. Term & Termination",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            Either party may terminate a project engagement under the following conditions:
          </p>
          <ul className="list-disc list-inside space-y-2 text-white/70 text-sm mb-4">
            <li><strong>For Convenience:</strong> With 30 days written notice to the other party, subject to any fixed-term commitments outlined in the SOW.</li>
            <li><strong>For Material Breach:</strong> Immediately if either party materially breaches any provision of these Terms or the SOW and fails to cure such breach within 14 calendar days after written notice.</li>
          </ul>
          <p className="text-white/70 leading-relaxed text-sm">
            Upon termination, Client shall pay Kormyx for all billable hours incurred, milestones achieved, and non-refundable third-party commitments made prior to the date of termination. Kormyx shall deliver all completed Work Product upon receipt of final settlement.
          </p>
        </>
      )
    },
    {
      id: "governing-law",
      title: "10. Governing Law & Dispute Resolution",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            These Terms and any dispute or controversy arising out of or relating to them shall be governed by and construed in accordance with the laws of India, without regard to conflict of law principles.
          </p>
          <p className="text-white/70 leading-relaxed mb-4">
            The parties agree to make good-faith efforts to resolve any dispute through amicable negotiation between senior executives. In the event negotiation fails within 30 days, any dispute shall be submitted to binding arbitration in New Delhi / Gurugram under the Indian Arbitration and Conciliation Act, conducted in the English language.
          </p>
          <p className="text-white/70 leading-relaxed text-sm">
            Subject to arbitration, courts in Delhi NCR, India shall retain exclusive jurisdiction over any injunctive or equitable relief.
          </p>
        </>
      )
    },
    {
      id: "updates",
      title: "11. Modifications to Terms",
      content: (
        <>
          <p className="text-white/70 leading-relaxed">
            We reserve the right to revise or update these Terms periodically to mirror evolving service models, technical architectures, or statutory regulations. Any revisions will take effect upon posting the revised Terms with an updated "Last Updated" date. Continued utilization of our platform or services following such revisions constitutes your acceptance of the amended terms.
          </p>
        </>
      )
    },
    {
      id: "contact",
      title: "12. Legal Inquiries & Notices",
      content: (
        <>
          <p className="text-white/70 leading-relaxed mb-4">
            For contractual notices, clarification regarding these Terms, or custom enterprise master service agreements (MSAs), please direct correspondence to our legal department:
          </p>
          <div className="bg-white/[0.03] border border-white/10 p-6 rounded-lg space-y-2 text-sm text-white/80">
            <p><strong className="text-white">Entity:</strong> Kormyx Technologies / Kormyx Inc.</p>
            <p><strong className="text-white">Attention:</strong> Legal &amp; Commercial Contracts Department</p>
            <p><strong className="text-white">Email:</strong> <a href="mailto:legal@kormyx.com" className="text-white underline underline-offset-4">legal@kormyx.com</a> or <a href="mailto:contact@kormyx.com" className="text-white underline underline-offset-4">contact@kormyx.com</a></p>
            <p><strong className="text-white">Regional Office:</strong> Delhi NCR / Gurugram, India</p>
          </div>
        </>
      )
    }
  ];

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-white/20">
      <SEO 
        title="Terms of Service | Kormyx"
        description="Review the Terms of Service governing engagements, software engineering, deliverables, IP ownership, and consulting services with Kormyx."
        canonicalUrl="/terms-of-service"
        breadcrumbs={[
          { name: "Home", url: "/" },
          { name: "Legal", url: "#" },
          { name: "Terms of Service", url: "/terms-of-service" }
        ]}
      />
      <Navbar />

      <main className="pt-32 pb-24">
        {/* Header Hero */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 mb-16 text-left animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <Scale size={14} className="text-white/80" />
            <span className="text-xs font-semibold tracking-widest text-gray-300 uppercase">Legal Agreement</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-light tracking-tight mb-6 text-left">
            Terms of <span className="text-white font-medium">Service</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-3xl font-light leading-relaxed text-left mb-6">
            These terms define our mutual commitments, deliverable ownership, intellectual property rights, and standard operating procedures for engineering and growth engagements.
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-white/50 border-t border-white/10 pt-6">
            <span>Last Updated: November 2026</span>
            <span>•</span>
            <span>Applies to: All Kormyx Engagements, Contracts &amp; Platforms</span>
          </div>
        </section>

        {/* Pillars Banner */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {corePillars.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <div 
                  key={index} 
                  className="bg-[#0A0A0A] border border-white/10 p-6 md:p-8 rounded-lg text-left transition-colors duration-300 hover:border-white/20"
                >
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-5">
                    <Icon className="text-white" size={22} />
                  </div>
                  <h3 className="text-lg font-medium text-white mb-2">{pillar.title}</h3>
                  <p className="text-sm text-white/60 leading-relaxed font-light">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Terms Content */}
        <section className="max-w-screen-xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Table of contents sidebar on large screens */}
            <aside className="lg:col-span-4 hidden lg:block">
              <div className="sticky top-28 bg-[#0A0A0A] border border-white/10 p-6 rounded-lg text-left">
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/10 text-white font-medium text-sm">
                  <FileText size={16} />
                  <span>Terms Index</span>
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
                  <p className="text-xs text-white/50 mb-3">Enterprise MSA or custom agreement needed?</p>
                  <a
                    href="mailto:legal@kormyx.com"
                    className="inline-flex items-center gap-2 text-xs text-white bg-white/10 hover:bg-white/20 px-3 py-2 rounded transition-colors w-full justify-center font-medium"
                  >
                    <Mail size={14} />
                    <span>Contact Legal Desk</span>
                  </a>
                </div>
              </div>
            </aside>

            {/* Main Terms Sections */}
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

export default TermsOfService;
