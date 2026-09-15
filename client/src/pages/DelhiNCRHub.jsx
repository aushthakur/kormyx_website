import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Sparkles, Building2, ChevronDown, ChevronUp, ShieldCheck, Zap } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import ScheduleModal from '../components/ScheduleModal';
import { CITIES, SERVICES, REGIONS } from '../data/locationsData';

const DelhiNCRHub = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  // Filter only Delhi NCR cities
  const ncrCities = Object.values(CITIES).filter(c => c.region === REGIONS.DELHI_NCR);
  const servicesList = Object.values(SERVICES);

  const ncrFaqs = [
    {
      q: 'Why should Delhi NCR businesses choose Kormyx over traditional local web agencies?',
      a: 'Most legacy web agencies across Delhi, Gurgaon, and Noida rely on slow, pre-packaged WordPress templates bloated with dozens of plugins that yield poor Google PageSpeed scores (often below 40 on mobile). Kormyx engineers bespoke, headless Next.js platforms and native React Native applications deployed on local Indian edge nodes, guaranteeing sub-150ms TTFB, 95+ Core Web Vitals, and strict DPDP Act compliance.'
    },
    {
      q: 'Which micro-markets in Delhi NCR does Kormyx cater to?',
      a: 'We provide dedicated localized engineering and growth teams across all major NCR hubs: Gurgaon (Cyber City, Golf Course Road, Udyog Vihar), Noida (Sector 62, Sector 18, Expressway), Central Delhi (Connaught Place, Barakhamba), South Delhi (Nehru Place, Saket, Okhla), West Delhi (Janakpuri, Rajouri Garden), North Delhi (NSP, Rohini), Greater Noida (Knowledge Park), Faridabad, and Ghaziabad.'
    },
    {
      q: 'Can Kormyx help our business rank #1 on Google Maps and Local Pack in Delhi NCR?',
      a: 'Yes. Our signature programmatic search framework combines hyper-localized schema markup (LocalBusiness, GeoCoordinates, FAQPage), citation building across premier Indian directories, and dedicated landing pages for specific NCR neighborhoods, enabling our clients to capture the coveted Google 3-Pack and outrank veteran competitors.'
    },
    {
      q: 'What is the average timeline to build and launch a custom platform in Delhi NCR?',
      a: 'High-conversion corporate websites and startup MVPs are typically built and deployed in 3 to 5 weeks. Complex multi-tenant SaaS products, enterprise e-commerce portals, and cross-platform mobile apps are executed in 6 to 10 weeks through structured two-week agile sprints with bi-weekly staging environment reviews.'
    },
    {
      q: 'Do you offer in-person consultations in Gurgaon, Delhi, or Noida?',
      a: 'Yes! Our senior technical architects and growth directors regularly conduct in-person discovery sessions and architectural reviews at client offices throughout Gurgaon Cyber City, Golf Course Road, South Delhi, and Noida Sector 62.'
    }
  ];

  const ncrSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Kormyx - Delhi NCR Technology & Digital Agency",
    "description": "Leading web development, mobile app engineering, SaaS product development, and SEO agency serving Delhi, Gurgaon, Noida, and the entire National Capital Region.",
    "url": "https://kormyx.com/locations/delhi-ncr",
    "telephone": "+91-98000-00000",
    "areaServed": [
      "Delhi", "New Delhi", "Gurgaon", "Gurugram", "Noida", "Greater Noida", "Faridabad", "Ghaziabad", "Manesar"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Gurugram / New Delhi",
      "addressRegion": "Delhi NCR",
      "addressCountry": "IN"
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": ncrFaqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col selection:bg-white selection:text-black text-left">
      <SEO 
        title="Delhi NCR Web Development, App & SEO Agency | Gurgaon, Noida, Delhi | Kormyx"
        description="Top-ranked digital engineering and SEO agency for Delhi NCR. Architecting custom SaaS platforms, high-speed Next.js websites, mobile apps, and search domination across Gurgaon, Noida, and Delhi."
        canonicalUrl="/locations/delhi-ncr"
        keywords="web development company Delhi NCR, app developers Gurgaon, software agency Noida, website design South Delhi, SEO services Gurgaon Cyber City, SaaS development NCR"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
          { name: 'Delhi NCR', url: '/locations/delhi-ncr' }
        ]}
        schemas={[ncrSchema, faqSchema]}
      />
      <Navbar />

      <ScheduleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <main className="flex-1 pt-24 pb-20 relative text-left">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-20 text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-6 text-left">
            <Sparkles size={14} className="text-white" />
            <span className="text-xs font-bold tracking-widest text-white uppercase">Premier Delhi NCR Tech Hub</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-normal tracking-tight text-white mb-6 text-left">
            Delhi NCR’s Authority in <br />
            <span className="font-light text-white/70">Web, Mobile & SaaS Engineering</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-3xl leading-relaxed mb-10 font-light text-left">
            From the corporate boardrooms of DLF Cyber City to the software campuses of Noida Sector 62 and commercial corridors of South Delhi, Kormyx engineers the digital engines powering the National Capital Region’s market leaders.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-16 text-left">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/80 transition-colors flex items-center justify-center gap-2"
            >
              Book Delhi NCR Strategy Session <ArrowRight size={16} />
            </button>
            <Link 
              to="/locations"
              className="bg-transparent border border-white/25 text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors text-left flex items-center justify-start"
            >
              View Pan-India Directory
            </Link>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl text-left">
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left">
              <span className="text-2xl sm:text-3xl font-bold text-white block mb-1">14+</span>
              <span className="text-xs text-white/50 uppercase tracking-widest">NCR Micro-Markets</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left">
              <span className="text-2xl sm:text-3xl font-bold text-white block mb-1">&lt; 150ms</span>
              <span className="text-xs text-white/50 uppercase tracking-widest">Target TTFB Speed</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left">
              <span className="text-2xl sm:text-3xl font-bold text-white block mb-1">84+</span>
              <span className="text-xs text-white/50 uppercase tracking-widest">Dedicated Service Pages</span>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-2xl text-left">
              <span className="text-2xl sm:text-3xl font-bold text-white block mb-1">99.9%</span>
              <span className="text-xs text-white/50 uppercase tracking-widest">Uptime Architecture</span>
            </div>
          </div>
        </section>

        {/* Delhi NCR Micro-Market Hub Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 text-left">
          <div className="max-w-3xl mb-12 text-left">
            <h2 className="text-3xl md:text-5xl font-serif font-normal text-white mb-4 text-left">
              Explore Delhi NCR Micro-Markets
            </h2>
            <p className="text-white/60 text-base leading-relaxed text-left">
              Select your specific city or locality in Delhi NCR to view localized case studies, service specifications, pricing benchmarks, and direct contact options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {ncrCities.map((city) => (
              <div 
                key={city.slug}
                className="bg-[#0A0A0A] border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-left"
              >
                <div className="text-left">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs text-white/70 font-semibold tracking-wider flex items-center gap-1">
                      <MapPin size={13} /> {city.state}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/10 text-white">
                      {city.tier}
                    </span>
                  </div>

                  <Link to={`/locations/${city.slug}`}>
                    <h3 className="text-2xl font-medium text-white group-hover:text-white/80 transition-colors mb-2 text-left">
                      {city.name}
                    </h3>
                  </Link>

                  <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-4 text-left">
                    {city.description}
                  </p>

                  {/* Micro Links to Services */}
                  <div className="pt-3 border-t border-white/10 mb-4 text-left">
                    <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest block mb-2">
                      Core Services in {city.name}:
                    </span>
                    <div className="grid grid-cols-2 gap-1.5 text-left">
                      {servicesList.map((svc) => (
                        <Link
                          key={svc.slug}
                          to={`/locations/${city.slug}/${svc.slug}`}
                          className="text-[11px] text-white/60 hover:text-white transition-colors truncate text-left"
                        >
                          → {svc.shortName}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-2">
                  <span className="text-[11px] text-white/40 truncate max-w-[170px]">
                    {city.address.split('/')[0]}
                  </span>
                  <Link 
                    to={`/locations/${city.slug}`}
                    className="text-xs font-bold text-white flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-wider"
                  >
                    View Hub <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Why Delhi NCR Businesses Choose Kormyx */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-20 text-left border-t border-white/10">
          <div className="max-w-3xl mb-16 text-left">
            <h2 className="text-3xl md:text-5xl font-serif font-normal text-white mb-6 text-left">
              Engineering Built for the Demands of Delhi NCR
            </h2>
            <p className="text-white/60 text-base leading-relaxed text-left">
              In a region characterized by intense corporate competition, your technology architecture is either a high-powered growth engine or a costly operational bottleneck.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#0A0A0A] border border-white/15 p-8 rounded-2xl text-left">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-xl font-medium text-white mb-3 text-left">Sub-150ms Edge Performance</h3>
              <p className="text-sm text-white/60 leading-relaxed text-left">
                We deploy your digital assets directly to Indian edge data centres in Delhi and Mumbai, ensuring instantaneous load times on Airtel, Jio, and broadband networks across NCR.
              </p>
            </div>

            <div className="bg-[#0A0A0A] border border-white/15 p-8 rounded-2xl text-left">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-6">
                <Building2 size={24} />
              </div>
              <h3 className="text-xl font-medium text-white mb-3 text-left">B2B & Enterprise Scalability</h3>
              <p className="text-sm text-white/60 leading-relaxed text-left">
                Whether integrating with legacy ERPs in Faridabad factories or building multi-tenant SaaS for Cyber City scaleups, our architectures are built for zero downtime.
              </p>
            </div>

            <div className="bg-[#0A0A0A] border border-white/15 p-8 rounded-2xl text-left">
              <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-6">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-medium text-white mb-3 text-left">Local Search & Maps Domination</h3>
              <p className="text-sm text-white/60 leading-relaxed text-left">
                Our programmatic SEO blueprints capture high-intent commercial searches across Delhi, Gurgaon, and Noida, putting your business at the top of Google results.
              </p>
            </div>
          </div>
        </section>

        {/* Delhi NCR FAQ Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 text-left">
          <div className="max-w-3xl mb-12 text-left">
            <h2 className="text-3xl md:text-4xl font-serif font-normal text-white mb-4 text-left">
              Frequently Asked Questions: Delhi NCR
            </h2>
            <p className="text-white/60 text-sm text-left">
              Answers to common questions from founders and business leaders across Delhi, Gurgaon, and Noida.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl text-left">
            {ncrFaqs.map((faq, idx) => (
              <div 
                key={idx}
                className="bg-[#0A0A0A] border border-white/15 rounded-2xl overflow-hidden transition-colors text-left"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4"
                >
                  <span className="text-base font-medium text-white text-left">{faq.q}</span>
                  {activeFaq === idx ? (
                    <ChevronUp size={20} className="text-white flex-shrink-0" />
                  ) : (
                    <ChevronDown size={20} className="text-white/40 flex-shrink-0" />
                  )}
                </button>
                {activeFaq === idx && (
                  <div className="px-6 pb-6 text-sm text-white/70 leading-relaxed border-t border-white/10 pt-4 text-left">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-12 text-left">
          <div className="bg-[#0A0A0A] border border-white/15 p-8 md:p-12 rounded-3xl text-left">
            <h2 className="text-3xl md:text-4xl font-serif font-normal text-white mb-4 text-left">
              Schedule Your Free Delhi NCR Strategy Session
            </h2>
            <p className="text-white/60 text-sm md:text-base max-w-2xl mb-8 text-left">
              Discuss your project scope, technical architecture, and growth timeline with our senior engineering team in Gurgaon & Delhi.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/80 transition-colors inline-flex items-center gap-2"
            >
              Book Consultation Now <ArrowRight size={16} />
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default DelhiNCRHub;
