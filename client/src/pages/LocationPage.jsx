import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  MapPin, CheckCircle2, ArrowRight, Sparkles, Star, ChevronDown, 
  ChevronUp, Globe, Smartphone, Cloud, TrendingUp, 
  Search, ArrowUpRight
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import ScheduleModal from '../components/ScheduleModal';
import { CITIES, SERVICES, REGIONS, getLocationServiceData } from '../data/locationsData';

const iconMap = {
  Globe: Globe,
  Smartphone: Smartphone,
  Cloud: Cloud,
  TrendingUp: TrendingUp,
  Search: Search,
  Sparkles: Sparkles
};

const LocationPage = () => {
  const { citySlug, serviceSlug } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState(null);

  const city = CITIES[citySlug];
  const service = serviceSlug ? SERVICES[serviceSlug] : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [citySlug, serviceSlug]);

  // If city is invalid, redirect to directory
  if (!city) {
    return (
      <div className="min-h-screen bg-[#050505] text-white flex flex-col items-start justify-center p-8 max-w-3xl mx-auto text-left">
        <h1 className="text-3xl font-serif mb-4 text-left">Location Not Found</h1>
        <p className="text-white/60 mb-6 text-left">The requested location is not available in our directory.</p>
        <Link to="/locations" className="bg-white text-black px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-widest">
          Browse All Locations
        </Link>
      </div>
    );
  }

  const isDelhiNcr = city.region === REGIONS.DELHI_NCR;
  const regionLabel = isDelhiNcr ? 'Delhi NCR' : city.state;

  // Case 1: Specific Service in City Page
  if (serviceSlug && service) {
    const pageData = getLocationServiceData(citySlug, serviceSlug);
    const ServiceIcon = iconMap[service.icon] || Globe;

    const localBusinessSchema = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "name": `Kormyx - ${service.name} in ${city.name}`,
      "description": pageData.metaDescription,
      "url": `https://kormyx.com${pageData.canonicalUrl}`,
      "telephone": "+91-98000-00000",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": city.address,
        "addressLocality": city.name,
        "addressRegion": regionLabel,
        "addressCountry": "IN"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": city.coordinates.lat,
        "longitude": city.coordinates.lng
      },
      "priceRange": "₹₹₹"
    };

    const serviceSchema = {
      "@context": "https://schema.org",
      "@type": "Service",
      "serviceType": service.name,
      "provider": {
        "@type": "ProfessionalService",
        "name": "Kormyx",
        "url": "https://kormyx.com"
      },
      "areaServed": {
        "@type": "City",
        "name": city.name
      },
      "description": service.description
    };

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": pageData.faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    };

    const otherServicesInCity = Object.values(SERVICES).filter(s => s.slug !== serviceSlug);
    const adjacentCities = city.nearbyLocations.map(slug => CITIES[slug]).filter(Boolean);

    return (
      <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col selection:bg-white/20 selection:text-white">
        <SEO 
          title={pageData.pageTitle}
          description={pageData.metaDescription}
          canonicalUrl={pageData.canonicalUrl}
          keywords={[...service.keywords, `${service.name} in ${city.name}`, `${service.shortName} ${regionLabel}`, `best ${service.name} company ${city.name}`]}
          breadcrumbs={pageData.breadcrumbs}
          schemas={[localBusinessSchema, serviceSchema, faqSchema]}
        />
        <Navbar />

        <ScheduleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

        <main className="flex-1 pt-24 pb-20 relative overflow-hidden">
          {/* Ambient Glows */}
          <div className="absolute top-12 left-10 w-96 h-96 bg-white/5 rounded-full blur-[160px] pointer-events-none"></div>
          <div className="absolute top-1/3 right-10 w-96 h-96 bg-white/5 rounded-full blur-[160px] pointer-events-none"></div>

          {/* Breadcrumbs */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 pt-6 pb-2 text-xs text-white/50 flex flex-wrap items-center gap-2">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <span>/</span>
            <Link to="/locations" className="hover:text-white transition-colors">Locations</Link>
            <span>/</span>
            {isDelhiNcr && (
              <>
                <Link to="/locations/delhi-ncr" className="hover:text-white transition-colors">Delhi NCR</Link>
                <span>/</span>
              </>
            )}
            <Link to={`/locations/${citySlug}`} className="hover:text-white transition-colors">{city.name}</Link>
            <span>/</span>
            <span className="text-white">{service.name}</span>
          </div>

          {/* Hero Section */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-16 relative z-10 text-left">
            <div className="max-w-4xl text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-6">
                <MapPin size={13} className="text-white" />
                <span className="text-xs font-bold tracking-widest text-white uppercase">
                  {city.name}, {regionLabel}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-normal tracking-tight text-white mb-6 leading-[1.15] text-left">
                {service.name} in <span className="text-white italic underline decoration-white/30">{city.name}</span>
              </h1>

              <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-8 text-left">
                {service.tagline}. Tailored specifically for ambitious businesses, technology startups, and corporate leaders operating across {city.name} and {regionLabel}.
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                >
                  Start Your {city.name} Project <ArrowRight size={16} />
                </button>
                <Link
                  to={`/locations/${citySlug}`}
                  className="w-full sm:w-auto bg-white/5 border border-white/15 text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors text-left flex items-center justify-start"
                >
                  All Services in {city.name}
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 text-left">
                <div>
                  <span className="text-xs text-white/40 uppercase tracking-widest block">Average TTFB</span>
                  <span className="text-lg font-bold text-white">&lt; 150ms Speed</span>
                </div>
                <div>
                  <span className="text-xs text-white/40 uppercase tracking-widest block">Core Web Vitals</span>
                  <span className="text-lg font-bold text-white">95+ Score</span>
                </div>
                <div>
                  <span className="text-xs text-white/40 uppercase tracking-widest block">Deployment</span>
                  <span className="text-lg font-bold text-white">Edge Caching</span>
                </div>
                <div>
                  <span className="text-xs text-white/40 uppercase tracking-widest block">Support</span>
                  <span className="text-lg font-bold text-white">30-Day Hypercare</span>
                </div>
              </div>
            </div>
          </section>

          {/* Local Market Context & Visual Graphic */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 border-t border-white/10 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
              <div className="lg:col-span-7 text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-white/60 block mb-2">
                  Market Intelligence: {city.name}
                </span>
                <h2 className="text-2xl sm:text-4xl font-serif font-normal text-white mb-6 text-left">
                  Why Businesses in {city.name} Require Elite {service.name}
                </h2>
                <p className="text-white/70 text-base leading-relaxed mb-6 font-light text-left">
                  {pageData.marketInsight}
                </p>
                <p className="text-white/60 text-sm leading-relaxed mb-6 text-left">
                  {city.businessContext}
                </p>

                <div className="bg-white/5 border border-white/10 p-6 rounded-2xl mb-6 text-left">
                  <span className="text-xs font-bold uppercase tracking-widest text-white/40 block mb-2">
                    Commercial Hub Focus
                  </span>
                  <p className="text-sm text-white/80 font-mono">
                    {city.address}
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5 text-left">
                <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-white/10 via-white/5 to-transparent p-8 relative overflow-hidden text-left">
                  <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white mb-6">
                    <ServiceIcon size={26} />
                  </div>
                  <h3 className="text-xl font-medium text-white mb-3 text-left">
                    {service.name} Specifications
                  </h3>
                  <p className="text-xs text-white/60 leading-relaxed mb-6 text-left">
                    {service.description}
                  </p>
                  <div className="pt-4 border-t border-white/10 text-left">
                    <span className="text-[11px] font-bold text-white/40 uppercase tracking-widest block mb-3">
                      Production Tech Stack:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.techStack.map((tech, i) => (
                        <span key={i} className="text-xs bg-white/10 text-white/80 px-3 py-1 rounded-md border border-white/10">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Key Deliverables Grid */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10 text-left">
            <div className="max-w-3xl mb-12 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-white/60 block mb-2">
                Deliverables & Value
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal text-white mb-4 text-left">
                What We Deliver for Your {city.name} Project
              </h2>
              <p className="text-white/60 text-sm md:text-base text-left">
                Every technical deliverable is engineered to provide an unassailable commercial moat against local competitors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              {service.deliverables.map((item, idx) => (
                <div key={idx} className="bg-white/[0.03] border border-white/10 p-8 rounded-2xl flex gap-5 hover:border-white/20 transition-all text-left">
                  <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0 mt-1">
                    <CheckCircle2 size={18} />
                  </div>
                  <div className="text-left">
                    <h3 className="text-lg font-medium text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 5-Step Process Timeline */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10 text-left">
            <div className="max-w-3xl mb-12 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-white/60 block mb-2">
                Proven Methodology
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal text-white mb-4 text-left">
                Our 5-Stage Engineering & Launch Framework
              </h2>
              <p className="text-white/60 text-sm md:text-base text-left">
                How we take your {service.name.toLowerCase()} project in {city.name} from discovery to national market leadership.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 text-left">
              {service.process.map((p, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex flex-col justify-between text-left">
                  <div className="text-left">
                    <span className="text-xs font-mono font-bold text-white block mb-3">{p.step}</span>
                    <h3 className="text-base font-medium text-white mb-2">{p.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Local Client Spotlight / Testimonial */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10 text-left">
            <div className="bg-gradient-to-br from-white/10 via-white/5 to-transparent border border-white/15 p-8 md:p-12 rounded-3xl text-left">
              <div className="max-w-3xl text-left">
                <div className="flex items-center gap-1 text-white mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                  <span className="text-xs text-white/60 ml-2 font-mono">5.0 / 5 Verified Review</span>
                </div>
                <blockquote className="text-lg md:text-2xl font-serif font-light text-white leading-relaxed mb-6 text-left">
                  "{city.clientSnippet.quote}"
                </blockquote>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/10 text-left">
                  <div>
                    <span className="text-sm font-semibold text-white block">{city.clientSnippet.name}</span>
                    <span className="text-xs text-white/50">{city.name}, {regionLabel}</span>
                  </div>
                  <div className="px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider inline-block">
                    Impact: {city.clientSnippet.metric}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Localized FAQ Section */}
          <section className="max-w-4xl mx-auto px-6 md:px-12 py-16 text-left">
            <div className="text-left mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-white/60 block mb-2">
                Frequently Asked Questions
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-normal text-white mb-4 text-left">
                Questions About {service.name} in {city.name}
              </h2>
            </div>

            <div className="space-y-4 text-left">
              {pageData.faqs.map((faq, idx) => (
                <div key={idx} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden transition-colors text-left">
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full text-left p-6 flex items-center justify-between gap-4"
                  >
                    <span className="text-base font-medium text-white">{faq.question}</span>
                    {activeFaq === idx ? (
                      <ChevronUp size={18} className="text-white flex-shrink-0" />
                    ) : (
                      <ChevronDown size={18} className="text-white/40 flex-shrink-0" />
                    )}
                  </button>
                  {activeFaq === idx && (
                    <div className="px-6 pb-6 text-sm text-white/70 leading-relaxed border-t border-white/5 pt-4 text-left">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Cross-Linking Mesh: Other Services & Adjacent Locations */}
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-lg font-serif text-white mb-4">
                  Other Services Available in {city.name}:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {otherServicesInCity.map(s => (
                    <Link
                      key={s.slug}
                      to={`/locations/${citySlug}/${s.slug}`}
                      className="text-xs text-white/60 hover:text-white p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all flex items-center justify-between"
                    >
                      <span>{s.name} in {city.name}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-serif text-white mb-4">
                  Nearby & Related Locations for {service.shortName}:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {adjacentCities.map(c => (
                    <Link
                      key={c.slug}
                      to={`/locations/${c.slug}/${serviceSlug}`}
                      className="text-xs text-white/60 hover:text-white p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all flex items-center justify-between"
                    >
                      <span>{service.shortName} in {c.name}</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Bottom Booking CTA */}
          <section className="max-w-5xl mx-auto px-6 md:px-12 pt-8 pb-12 text-left">
            <div className="bg-gradient-to-r from-white/10 via-white/5 to-transparent border border-white/15 p-8 md:p-12 rounded-3xl text-left">
              <h2 className="text-3xl md:text-4xl font-serif font-normal text-white mb-4 text-left">
                Partner with Kormyx in {city.name}
              </h2>
              <p className="text-white/60 text-sm md:text-base max-w-2xl mb-8 text-left">
                Ready to engineer a digital platform that outpaces competitors in {city.name} and across {regionLabel}? Connect with our technical team today.
              </p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors inline-flex items-center gap-2"
              >
                Schedule Technical Discovery Call <ArrowRight size={16} />
              </button>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    );
  }

  // Case 2: City Overview Hub (e.g. /locations/gurgaon)
  const cityServices = Object.values(SERVICES);
  const adjacentCities = city.nearbyLocations.map(slug => CITIES[slug]).filter(Boolean);

  const citySchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": `Kormyx - Digital Engineering & Growth Agency in ${city.name}`,
    "description": `Full-service digital agency providing custom website development, mobile apps, SaaS engineering, and SEO in ${city.name}, ${regionLabel}.`,
    "url": `https://kormyx.com/locations/${citySlug}`,
    "telephone": "+91-98000-00000",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": city.address,
      "addressLocality": city.name,
      "addressRegion": regionLabel,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": city.coordinates.lat,
      "longitude": city.coordinates.lng
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col selection:bg-white/20 selection:text-white">
      <SEO 
        title={`Top Web Development, App & SaaS Agency in ${city.name}, ${regionLabel} | Kormyx`}
        description={`Kormyx is the premier digital engineering agency in ${city.name} (${regionLabel}). Custom Next.js web development, mobile apps, cloud SaaS, and SEO services.`}
        canonicalUrl={`/locations/${citySlug}`}
        keywords={[`web development company ${city.name}`, `app developers ${city.name}`, `SaaS development ${city.name}`, `SEO agency ${city.name}`, `software company ${regionLabel}`]}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' },
          ...(isDelhiNcr ? [{ name: 'Delhi NCR', url: '/locations/delhi-ncr' }] : []),
          { name: city.name, url: `/locations/${citySlug}` }
        ]}
        schemas={[citySchema]}
      />
      <Navbar />

      <ScheduleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <main className="flex-1 pt-24 pb-20 relative overflow-hidden">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-8 pb-16 relative z-10 text-left">
          <div className="max-w-4xl text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-6">
              <MapPin size={13} className="text-white" />
              <span className="text-xs font-bold tracking-widest text-white/80 uppercase">
                {city.name} Commercial Hub ({city.tier})
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-normal tracking-tight text-white mb-6 leading-tight text-left">
              Technology & Growth Agency <br />
              <span className="text-white italic underline decoration-white/30">in {city.name}, {regionLabel}</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 font-light leading-relaxed mb-8 text-left">
              {city.description}
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-10">
              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
              >
                Schedule {city.name} Consultation <ArrowRight size={16} />
              </button>
              <Link
                to="/locations"
                className="w-full sm:w-auto bg-white/5 border border-white/15 text-white px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/10 transition-colors text-left flex items-center justify-start"
              >
                Explore All Regions
              </Link>
            </div>
          </div>
        </section>

        {/* Services in this City Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10 text-left">
          <div className="max-w-3xl mb-12 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-white/60 block mb-2">
              Capabilities
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-normal text-white mb-4 text-left">
              Core Engineering & Growth Services in {city.name}
            </h2>
            <p className="text-white/60 text-sm md:text-base text-left">
              Explore our specialized technical offerings tailored to {city.name}'s business environment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {cityServices.map((svc) => {
              const ServiceIcon = iconMap[svc.icon] || Globe;
              return (
                <div 
                  key={svc.slug}
                  className="bg-white/[0.03] border border-white/10 hover:border-white/40 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 hover:bg-white/[0.06] text-left"
                >
                  <div className="text-left">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white mb-4">
                      <ServiceIcon size={20} />
                    </div>
                    <Link to={`/locations/${citySlug}/${svc.slug}`}>
                      <h3 className="text-xl font-medium text-white group-hover:text-white/80 transition-colors mb-2 text-left">
                        {svc.name}
                      </h3>
                    </Link>
                    <p className="text-xs text-white/60 leading-relaxed mb-6 text-left">
                      {svc.tagline}
                    </p>
                  </div>
                  <Link 
                    to={`/locations/${citySlug}/${svc.slug}`}
                    className="text-xs font-bold text-white flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-wider pt-4 border-t border-white/10"
                  >
                    View {svc.shortName} in {city.name} <ArrowRight size={13} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        {/* Local Market Context */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10 text-left">
          <div className="max-w-3xl text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-white/60 block mb-2">
              Strategic Landscape
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-normal text-white mb-6 text-left">
              The Digital Ecosystem of {city.name}
            </h2>
            <p className="text-white/70 text-base leading-relaxed mb-6 text-left">
              {city.businessContext}
            </p>
            <div className="space-y-3 mb-8 text-left">
              {city.localHighlights.map((hl, i) => (
                <div key={i} className="flex items-start gap-3 text-left">
                  <CheckCircle2 size={16} className="text-white flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-white/80">{hl}</span>
                </div>
              ))}
            </div>
            <div className="p-4 bg-white/5 border border-white/10 rounded-xl inline-block text-xs text-white/60 font-mono">
              Hub Location: {city.address}
            </div>
          </div>
        </section>

        {/* Cross-linking to Adjacent Locations */}
        {adjacentCities.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 border-t border-white/10 text-left">
            <h3 className="text-xl font-serif text-white mb-6 text-left">
              Adjacent & Connected Economic Hubs:
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-left">
              {adjacentCities.map((c) => (
                <Link
                  key={c.slug}
                  to={`/locations/${c.slug}`}
                  className="p-4 bg-white/[0.03] border border-white/10 hover:border-white/25 rounded-xl text-left group transition-all"
                >
                  <span className="text-sm font-medium text-white group-hover:text-white/80 block mb-1 text-left">
                    {c.name}
                  </span>
                  <span className="text-[11px] text-white/40 text-left">{c.state}</span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default LocationPage;
