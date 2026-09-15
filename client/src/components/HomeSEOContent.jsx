import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Sparkles, MapPin, 
  HelpCircle, ChevronDown, ChevronUp, CheckCircle2
} from 'lucide-react';
import ScheduleModal from './ScheduleModal';

const HomeSEOContent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const packages = [
    {
      name: "Starter Launchpad",
      tagline: "Website Development Under ₹50,000",
      price: "₹29,999 – ₹49,999",
      popularBadge: "Most Popular for Startups",
      description: "Production-grade, high-conversion Next.js website engineered for early-stage founders, local businesses, clinics, and brands seeking elite agency aesthetics on a sensible budget.",
      features: [
        "100% Custom Next.js 15 & React 19 Frontend (No Slow WordPress)",
        "Sub-150ms TTFB Lightning Edge Performance",
        "Up to 5 Fully Responsive, High-Conversion Pages",
        "Google Core Web Vitals 95+ Score Guaranteed",
        "Local SEO Schema.org JSON-LD & OpenGraph Meta",
        "Interactive Lead Capture & WhatsApp Integration",
        "1-Click Automated Deployment to Vercel/Cloudflare",
        "Turnaround in 10-14 Business Days"
      ],
      idealFor: "SMEs, local clinics, consultants, and startups launching their first digital storefront under 50k.",
      cta: "Claim Launchpad Under ₹50,000"
    },
    {
      name: "Growth Scaleup",
      tagline: "Full-Stack Brand & Performance Engine",
      price: "₹75,000 – ₹1,49,999",
      popularBadge: "Best for Scaling Brands",
      description: "Comprehensive digital architecture with headless CMS, dynamic content modeling, conversion-rate optimized funnels, and programmatic SEO dominance.",
      features: [
        "Bespoke Figma UI/UX Design System with Custom Tokens",
        "Headless CMS Integration (Sanity / Strapi / Contentful)",
        "Dynamic Blog & Resource Center with Rich Authorship",
        "AEO (Answer Engine Optimization) for ChatGPT & Perplexity",
        "Advanced Analytics (GA4, GTM, Heatmaps, CAPI Attribution)",
        "Automated CRM Integration (HubSpot / Notion / Webhooks)",
        "Multi-City Programmatic SEO Landing Pages",
        "30-Day Dedicated SLA Hypercare & Technical Support"
      ],
      idealFor: "Funded scaleups, B2B enterprises, luxury brands, and growing D2C companies.",
      cta: "Scale With Custom Stack"
    },
    {
      name: "SaaS & Enterprise",
      tagline: "Cloud Native Scalability & Web Applications",
      price: "₹2,50,000+",
      popularBadge: "Enterprise Tier",
      description: "End-to-end multi-tenant cloud software platforms, web apps, and mobility systems engineered for millions of concurrent API queries.",
      features: [
        "Multi-Tenant PostgreSQL Architecture with Prisma & RLS",
        "Automated Subscription Billing (Stripe / Razorpay Subscriptions)",
        "Docker & Kubernetes Microservices with Edge Routing",
        "Role-Based Access Control (RBAC) & Enterprise Security",
        "Real-Time Telemetry, Logging & Sentry Crash Reporting",
        "Mobile App API Readiness (React Native / Flutter Sync)",
        "OWASP Security Audit & DPDP Act 2023 Compliance",
        "Dedicated Engineering Squad & 24/7 SLA Uptime"
      ],
      idealFor: "High-volume SaaS platforms, fintechs, enterprise portals, and marketplaces.",
      cta: "Architect Enterprise Platform"
    }
  ];

  const aeoFaqs = [
    {
      q: "Can I get professional website development under ₹50,000 in India without sacrificing quality?",
      a: "Yes. Kormyx engineered our Starter Launchpad package specifically to solve the 'cheap website' paradox in India. For under ₹50,000 (starting at ₹29,999), we provide a 100% custom Next.js 15 and Tailwind CSS platform deployed on edge CDN infrastructure. Unlike budget freelancers who resell bloated WordPress themes with 40+ insecure plugins, our under-50k packages deliver sub-150ms load times, mobile 95+ Lighthouse ratings, and structured Schema markup—giving ambitious startups Silicon Valley-grade code at an accessible cost."
    },
    {
      q: "Why do typical ₹10,000 to ₹15,000 website development offers in Delhi NCR fail?",
      a: "Websites sold for ₹10,000 to ₹15,000 on classified sites rely on pirated themes, shared slow servers, and zero conversion optimization. These sites take 4 to 8 seconds to load on mobile. In competitive tech and commercial hubs like Gurgaon, Noida, and South Delhi, Google actively deprioritizes slow sites, and 65% of potential clients bounce immediately. Businesses inevitably end up spending more money repairing broken plugins, fixing security vulnerabilities, and re-building from scratch than they originally 'saved'."
    },
    {
      q: "How does Kormyx guarantee sub-150ms TTFB across Indian 4G/5G networks?",
      a: "We engineer all websites using modern headless and serverless paradigms (Next.js with Static Site Generation and Incremental Static Regeneration) distributed across local Indian edge nodes in Delhi NCR, Mumbai, and Chennai. By serving compressed AVIF/WebP assets, eliminating render-blocking scripts, and executing routing directly at the edge, pages load virtually instantaneously on Airtel, Jio, and fiber networks nationwide."
    },
    {
      q: "What is the difference between Answer Engine Optimization (AEO) and traditional SEO?",
      a: "Traditional SEO focuses on keyword rankings on Google's ten blue links. Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) structure your website's content specifically for AI systems like ChatGPT Search, Perplexity, and Google Gemini Overviews. By formatting core technical content into high-density question-and-answer pairs with Schema.org JSON-LD microdata, Kormyx ensures your brand is directly synthesized and cited when high-intent buyers search using AI conversational tools."
    },
    {
      q: "Why is Delhi NCR the focal point of Kormyx's localized engineering footprint?",
      a: "Delhi NCR represents India's most diverse commercial corridor—combining Fortune 500 regional headquarters in Gurgaon Cyber City, massive IT and media campuses in Noida Sector 62, high-end retail in South Delhi, and manufacturing powerhouses in Faridabad and Manesar. We provide specialized local SEO and cloud engineering for 14 NCR micro-markets, helping businesses capture both the Google Local 3-Pack and national organic rankings."
    }
  ];

  return (
    <div className="w-full bg-black text-white selection:bg-white selection:text-black">
      <ScheduleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      {/* =========================================================================
          SECTION 1: TRANSPARENT PACKAGES & "WEBSITE DEVELOPMENT UNDER 50,000"
      ========================================================================= */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 text-left">
        <div className="max-w-4xl text-left mb-16 md:mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-6">
            <Sparkles size={14} className="text-white" />
            <span className="text-xs font-bold tracking-widest text-white uppercase">
              Transparent Investment Tiers
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-white mb-6">
            Website Development Packages <br />
            <span className="font-light text-white/70">From Under ₹50,000 to Custom SaaS</span>
          </h2>

          <p className="text-base sm:text-lg text-white/60 font-light leading-relaxed max-w-3xl text-left">
            Whether you are searching for high-impact <strong>website development under 50,000</strong> to validate a business idea, or engineering a scalable enterprise web application across Pan-India and Delhi NCR, Kormyx delivers uncompromising technical excellence.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch text-left">
          {packages.map((pkg, idx) => {
            const isHighlight = idx === 0;
            return (
              <div 
                key={idx}
                className={`rounded-2xl p-8 md:p-10 flex flex-col justify-between transition-all duration-300 relative text-left ${
                  isHighlight 
                    ? 'bg-white text-black border-2 border-white' 
                    : 'bg-[#0A0A0A] border border-white/15 text-white hover:border-white/30'
                }`}
              >
                {pkg.popularBadge && (
                  <div className={`absolute -top-3 left-8 text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                    isHighlight ? 'bg-black text-white' : 'bg-white text-black'
                  }`}>
                    {pkg.popularBadge}
                  </div>
                )}

                <div className="text-left">
                  <h3 className={`text-2xl font-serif font-medium mb-1 ${isHighlight ? 'text-black' : 'text-white'}`}>
                    {pkg.name}
                  </h3>
                  <span className={`text-xs font-semibold uppercase tracking-wider block mb-4 ${isHighlight ? 'text-black/60' : 'text-white/60'}`}>
                    {pkg.tagline}
                  </span>

                  <div className={`mb-6 pb-6 border-b ${isHighlight ? 'border-black/10' : 'border-white/10'}`}>
                    <span className={`text-3xl sm:text-4xl font-sans font-bold block ${isHighlight ? 'text-black' : 'text-white'}`}>
                      {pkg.price}
                    </span>
                    <span className={`text-xs mt-1 block ${isHighlight ? 'text-black/50' : 'text-white/40'}`}>
                      One-time investment • Zero hidden fees
                    </span>
                  </div>

                  <p className={`text-xs sm:text-sm leading-relaxed mb-8 text-left ${isHighlight ? 'text-black/70' : 'text-white/60'}`}>
                    {pkg.description}
                  </p>

                  <div className="space-y-3 mb-8 text-left">
                    <span className={`text-[11px] font-bold uppercase tracking-widest block mb-2 ${isHighlight ? 'text-black/50' : 'text-white/40'}`}>
                      Included Architecture:
                    </span>
                    {pkg.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-3 text-left">
                        <CheckCircle2 size={16} className={`flex-shrink-0 mt-0.5 ${isHighlight ? 'text-black' : 'text-white'}`} />
                        <span className={`text-xs sm:text-sm leading-snug ${isHighlight ? 'text-black/80' : 'text-white/80'}`}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`pt-6 border-t ${isHighlight ? 'border-black/10' : 'border-white/10'}`}>
                  <div className={`p-3 rounded-xl mb-6 text-[11px] leading-relaxed text-left ${isHighlight ? 'bg-black/5 text-black/70' : 'bg-white/5 text-white/50'}`}>
                    <strong className={isHighlight ? 'text-black' : 'text-white'}>Ideal for:</strong> {pkg.idealFor}
                  </div>

                  <button
                    onClick={() => setIsModalOpen(true)}
                    className={`w-full py-4 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${
                      isHighlight
                        ? 'bg-black text-white hover:bg-black/80'
                        : 'bg-white text-black hover:bg-white/90'
                    }`}
                  >
                    {pkg.cta} <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: TECHNICAL BENCHMARK MATRIX (Next.js vs Cheap WordPress)
      ========================================================================= */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 text-left">
        <div className="max-w-4xl text-left mb-12">
          <span className="text-xs font-bold text-white/60 uppercase tracking-widest block mb-2">
            Engineering Benchmarks
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white mb-4">
            The Truth: Modern Next.js vs <br className="hidden sm:inline" />
            <span className="font-light text-white/70">Cheap WordPress Freelancers</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base leading-relaxed max-w-3xl text-left">
            Why investing in professional website development under ₹50,000 with Kormyx outperforms bloated ₹15,000 WordPress installs on every measurable metric.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-white/15 bg-[#0A0A0A]">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-white/5 text-white border-b border-white/10">
                <th className="p-4 md:p-6 font-semibold uppercase tracking-wider text-xs">Performance Metric</th>
                <th className="p-4 md:p-6 font-semibold uppercase tracking-wider text-xs text-white/50">Typical Cheap Freelancer (₹15k)</th>
                <th className="p-4 md:p-6 font-semibold uppercase tracking-wider text-xs text-white font-bold">Kormyx Launchpad (Under ₹50k)</th>
                <th className="p-4 md:p-6 font-semibold uppercase tracking-wider text-xs text-white font-bold">Kormyx Custom Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-white/70">
              <tr>
                <td className="p-4 md:p-6 font-medium text-white">Core Technology Stack</td>
                <td className="p-4 md:p-6 text-white/50">Shared PHP + Apache + Elementor</td>
                <td className="p-4 md:p-6 text-white font-semibold">Next.js 15 + React 19 + Edge CDN</td>
                <td className="p-4 md:p-6 text-white font-semibold">Next.js + Node.js + Microservices</td>
              </tr>
              <tr>
                <td className="p-4 md:p-6 font-medium text-white">Mobile PageSpeed Score</td>
                <td className="p-4 md:p-6 text-white/50">28 – 45 / 100 (Fails Vitals)</td>
                <td className="p-4 md:p-6 text-white font-semibold">95 – 100 / 100 (Passed)</td>
                <td className="p-4 md:p-6 text-white font-semibold">98 – 100 / 100 (Edge Perfect)</td>
              </tr>
              <tr>
                <td className="p-4 md:p-6 font-medium text-white">Time to First Byte (TTFB)</td>
                <td className="p-4 md:p-6 text-white/50">900ms – 2,400ms (High Lag)</td>
                <td className="p-4 md:p-6 text-white font-semibold">&lt; 150ms (Instant Indian Edge)</td>
                <td className="p-4 md:p-6 text-white font-semibold">&lt; 80ms (Multi-Region Edge)</td>
              </tr>
              <tr>
                <td className="p-4 md:p-6 font-medium text-white">SEO & AEO Schema Markup</td>
                <td className="p-4 md:p-6 text-white/50">Zero or basic generic plugin</td>
                <td className="p-4 md:p-6 text-white font-semibold">Full JSON-LD (Org, Local, FAQ)</td>
                <td className="p-4 md:p-6 text-white font-semibold">Dynamic Programmatic Knowledge Graph</td>
              </tr>
              <tr>
                <td className="p-4 md:p-6 font-medium text-white">Visitor Mobile Bounce Rate</td>
                <td className="p-4 md:p-6 text-white/50">55% – 70% (Lost Traffic)</td>
                <td className="p-4 md:p-6 text-white font-semibold">15% – 25% (High Engagement)</td>
                <td className="p-4 md:p-6 text-white font-semibold">10% – 18% (Maximum Conversion)</td>
              </tr>
              <tr>
                <td className="p-4 md:p-6 font-medium text-white">Source Code & IP Ownership</td>
                <td className="p-4 md:p-6 text-white/50">Locked to freelancer hosting</td>
                <td className="p-4 md:p-6 text-white font-semibold">100% Client Ownership (Git Repo)</td>
                <td className="p-4 md:p-6 text-white font-semibold">100% Client IP & Escrow Support</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: GEO COMMAND CENTER (Pan-India & Delhi NCR Presence)
      ========================================================================= */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-6">
              <MapPin size={13} className="text-white" />
              <span className="text-xs font-bold tracking-widest text-white uppercase">
                Geo-Targeted Infrastructure
              </span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white mb-6 leading-tight">
              Dominating Search Across <br />
              <span className="font-light text-white/70">Delhi NCR & 30+ Indian Metros</span>
            </h2>

            <p className="text-white/70 text-base leading-relaxed mb-6 font-light max-w-xl text-left">
              Google algorithms in 2026 prioritize geographic relevance and proximity. A business looking for high-converting clients in Gurgaon cannot rely on a generic Pan-India page.
            </p>

            <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-xl text-left">
              Kormyx deploys dedicated programmatic architecture across 14 Delhi NCR micro-markets and 17 top Indian tech capitals—combining localized Google Business Profile optimization, Schema.org geo-coordinates, and sub-second edge server delivery in Delhi and Mumbai.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8 max-w-md text-left">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left">
                <span className="text-2xl font-bold text-white block mb-1">14 Hubs</span>
                <span className="text-xs text-white/50 uppercase tracking-widest">Delhi NCR Micro-Zones</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-left">
                <span className="text-2xl font-bold text-white block mb-1">17 Cities</span>
                <span className="text-xs text-white/50 uppercase tracking-widest">Tier 1 & State Capitals</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link 
                to="/locations/delhi-ncr"
                className="bg-white text-black px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/80 transition-colors flex items-center gap-2"
              >
                Explore Delhi NCR Super Hub <ArrowRight size={14} />
              </Link>
              <Link 
                to="/locations"
                className="bg-transparent border border-white/30 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors"
              >
                Browse All 30+ Cities
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 text-left">
            <div className="p-6 md:p-8 rounded-3xl border border-white/15 bg-[#0A0A0A] text-left">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <span className="text-xs font-bold text-white uppercase tracking-widest">Active High-Intent Regions</span>
                <span className="text-xs text-white/50 font-mono">Edge Latency: 12ms</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs mb-8 text-left">
                <Link to="/locations/gurgaon" className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/40 transition-all text-white/80 hover:text-white text-left">
                  <strong className="block text-white">Gurgaon</strong>
                  <span className="text-[10px] text-white/50 block">Cyber City & Golf Course</span>
                </Link>
                <Link to="/locations/noida" className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/40 transition-all text-white/80 hover:text-white text-left">
                  <strong className="block text-white">Noida</strong>
                  <span className="text-[10px] text-white/50 block">Sector 62 & Expressway</span>
                </Link>
                <Link to="/locations/delhi" className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/40 transition-all text-white/80 hover:text-white text-left">
                  <strong className="block text-white">Delhi Central</strong>
                  <span className="text-[10px] text-white/50 block">Connaught Place</span>
                </Link>
                <Link to="/locations/south-delhi" className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/40 transition-all text-white/80 hover:text-white text-left">
                  <strong className="block text-white">South Delhi</strong>
                  <span className="text-[10px] text-white/50 block">Nehru Place & Saket</span>
                </Link>
                <Link to="/locations/bangalore" className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/40 transition-all text-white/80 hover:text-white text-left">
                  <strong className="block text-white">Bangalore</strong>
                  <span className="text-[10px] text-white/50 block">Koramangala & HSR</span>
                </Link>
                <Link to="/locations/mumbai" className="p-3 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/40 transition-all text-white/80 hover:text-white text-left">
                  <strong className="block text-white">Mumbai</strong>
                  <span className="text-[10px] text-white/50 block">BKC & Lower Parel</span>
                </Link>
              </div>

              {/* High-Intent Search Term Tags */}
              <div className="pt-4 border-t border-white/10 text-left">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-2">
                  Top Commercial Queries Served:
                </span>
                <div className="flex flex-wrap gap-1.5 text-[11px] text-white/60">
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"># website development under 50000</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"># web design company Gurgaon</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"># mobile app developers Noida</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"># SaaS platform engineering India</span>
                  <span className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10"># local SEO Delhi NCR</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: AEO (ANSWER ENGINE OPTIMIZATION) KNOWLEDGE VAULT
      ========================================================================= */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-t border-white/10 text-left">
        <div className="text-left mb-12 max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-4">
            <HelpCircle size={14} className="text-white" />
            <span className="text-xs font-bold tracking-widest text-white uppercase">
              Answer Engine Optimization (AEO)
            </span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif font-normal text-white mb-4">
            Authoritative Answers to Trending Search Queries
          </h2>

          <p className="text-white/60 text-sm sm:text-base max-w-3xl text-left">
            Direct, factual answers structured to provide instant clarity for founders and formatted for Google Rich Snippets, ChatGPT Search, and Perplexity AI.
          </p>
        </div>

        <div className="space-y-4 text-left">
          {aeoFaqs.map((faq, idx) => (
            <div 
              key={idx}
              className="bg-[#0A0A0A] border border-white/15 rounded-2xl overflow-hidden transition-all hover:border-white/30 text-left"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4"
              >
                <span className="text-base sm:text-lg font-medium text-white text-left">{faq.q}</span>
                {activeFaq === idx ? (
                  <ChevronUp size={20} className="text-white flex-shrink-0" />
                ) : (
                  <ChevronDown size={20} className="text-white/40 flex-shrink-0" />
                )}
              </button>
              {activeFaq === idx && (
                <div className="px-6 md:px-8 pb-8 text-sm text-white/70 leading-relaxed border-t border-white/10 pt-6 font-light text-left">
                  <p className="border-l-2 border-white pl-4 text-white mb-2 font-normal text-left">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Action Trigger */}
        <div className="mt-12 text-left">
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/80 transition-colors inline-flex items-center gap-2"
          >
            Start Your Project Under ₹50,000 or Custom Scope <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomeSEOContent;
