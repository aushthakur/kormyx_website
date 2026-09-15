import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import ScheduleModal from '../components/ScheduleModal';
import { CITIES, SERVICES, REGIONS } from '../data/locationsData';

const LocationDirectory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredCities = useMemo(() => {
    return Object.values(CITIES).filter((city) => {
      const matchesSearch = 
        city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        city.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesRegion = selectedRegion === 'all' || city.region === selectedRegion;
      return matchesSearch && matchesRegion;
    });
  }, [searchQuery, selectedRegion]);

  const serviceList = Object.values(SERVICES);

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col selection:bg-white selection:text-black">
      <SEO 
        title="Pan-India Tech & Digital Agency Locations | Delhi NCR, Metros & States | Kormyx"
        description="Explore Kormyx's extensive Pan-India engineering and digital growth footprint. Deep local coverage across Delhi NCR, Tier-1 tech capitals, and major Indian state economic hubs."
        canonicalUrl="/locations"
        keywords="web development company India, app development agency Delhi NCR, SaaS engineering Bangalore, digital marketing agency Mumbai, software company Gurgaon, IT agency Noida"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations' }
        ]}
      />
      <Navbar />

      <ScheduleModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <main className="flex-1 pt-24 pb-20 relative text-left">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 pt-12 pb-16 text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-6 text-left">
            <Sparkles size={14} className="text-white" />
            <span className="text-xs font-semibold tracking-widest text-white uppercase">Pan-India Technology Footprint</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-normal tracking-tight text-white mb-6 text-left">
            Engineering & Growth <br className="hidden sm:inline" />
            <span className="font-light text-white/70">Across Every Indian Economic Hub</span>
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-3xl leading-relaxed mb-10 font-light text-left">
            Kormyx powers high-growth brands, disruptive startups, and established enterprises across 30+ key Indian regions with custom SaaS platforms, modern Next.js websites, mobile applications, and search engine domination.
          </p>

          {/* Quick CTA to Delhi NCR Hub */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white/5 border border-white/10 rounded-2xl max-w-2xl mb-12 text-left">
            <div className="text-left flex-1">
              <span className="text-xs font-bold uppercase tracking-widest text-white block mb-0.5">Special Focus: Delhi NCR</span>
              <span className="text-xs text-white/70">Looking for dedicated services in Delhi, Gurgaon, Noida, or Faridabad?</span>
            </div>
            <Link 
              to="/locations/delhi-ncr"
              className="bg-white text-black px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/80 transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              Explore Delhi NCR Hub <ArrowRight size={14} />
            </Link>
          </div>

          {/* Search and Filters */}
          <div className="max-w-4xl bg-white/[0.03] border border-white/10 p-4 md:p-6 rounded-2xl mb-12 text-left">
            <div className="mb-6">
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
                <input 
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search city, neighborhood, or state (e.g. Gurgaon, Noida, Bangalore, Connaught Place)..."
                  className="w-full pl-11 pr-4 py-3 bg-[#0A0A0A] border border-white/15 rounded-xl text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 transition-colors"
                />
              </div>
            </div>

            {/* Region Filter Pills */}
            <div className="flex flex-wrap items-center justify-start gap-2 pt-2 border-t border-white/10 text-left">
              <span className="text-xs text-white/40 uppercase tracking-widest mr-2">Filter Region:</span>
              <button
                onClick={() => setSelectedRegion('all')}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedRegion === 'all' 
                    ? 'bg-white text-black font-semibold' 
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                All Regions ({Object.keys(CITIES).length})
              </button>
              <button
                onClick={() => setSelectedRegion(REGIONS.DELHI_NCR)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedRegion === REGIONS.DELHI_NCR 
                    ? 'bg-white text-black font-semibold' 
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                Delhi NCR (14 Hubs)
              </button>
              <button
                onClick={() => setSelectedRegion(REGIONS.TIER_1)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedRegion === REGIONS.TIER_1 
                    ? 'bg-white text-black font-semibold' 
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                Tier-1 Metros (7 Cities)
              </button>
              <button
                onClick={() => setSelectedRegion(REGIONS.STATE_CAPITALS)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedRegion === REGIONS.STATE_CAPITALS 
                    ? 'bg-white text-black font-semibold' 
                    : 'bg-white/5 text-white/70 hover:bg-white/10 border border-white/10'
                }`}
              >
                State Capitals & Tier-2 (10 Cities)
              </button>
            </div>
          </div>
        </section>

        {/* Cities Grid */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 pb-24 text-left">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-normal text-white text-left">
              Available Service Hubs <span className="text-sm font-sans text-white/40">({filteredCities.length} locations found)</span>
            </h2>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="text-xs uppercase tracking-widest text-white/70 hover:text-white underline"
            >
              Request Custom Region →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
            {filteredCities.map((city) => {
              const isNcr = city.region === REGIONS.DELHI_NCR;
              return (
                <div 
                  key={city.slug}
                  className="bg-[#0A0A0A] border border-white/10 hover:border-white/30 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 text-left"
                >
                  <div className="text-left">
                    {/* Header Badges */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-white/50">
                        <MapPin size={13} className="text-white" />
                        {city.state}
                      </span>
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${
                        isNcr ? 'bg-white/10 text-white border-white/30' : 'bg-white/5 text-white/60 border-white/10'
                      }`}>
                        {city.tier}
                      </span>
                    </div>

                    {/* City Title */}
                    <Link to={`/locations/${city.slug}`}>
                      <h3 className="text-2xl font-medium text-white group-hover:text-white/80 transition-colors mb-2 text-left">
                        {city.name}
                      </h3>
                    </Link>

                    <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-5 text-left">
                      {city.description}
                    </p>

                    {/* Service Links in this City */}
                    <div className="pt-4 border-t border-white/10 mb-4 text-left">
                      <span className="text-[11px] font-semibold text-white/40 uppercase tracking-widest block mb-2">
                        Specialized Services:
                      </span>
                      <div className="grid grid-cols-2 gap-1.5 text-left">
                        {serviceList.slice(0, 4).map((s) => (
                          <Link 
                            key={s.slug}
                            to={`/locations/${city.slug}/${s.slug}`}
                            className="text-[11px] text-white/60 hover:text-white transition-colors truncate text-left inline-block"
                          >
                            • {s.shortName} in {city.name.split(' ')[0]}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between mt-2">
                    <span className="text-[11px] text-white/40 truncate max-w-[180px]">
                      {city.address.split('/')[0]}
                    </span>
                    <Link 
                      to={`/locations/${city.slug}`}
                      className="text-xs font-semibold text-white flex items-center gap-1 group-hover:gap-2 transition-all uppercase tracking-wider"
                    >
                      Explore Hub <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Pan-India Engineering Banner */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 text-left">
          <div className="rounded-3xl bg-[#0A0A0A] border border-white/15 p-8 md:p-14 text-left">
            <div className="max-w-3xl text-left">
              <h2 className="text-3xl md:text-5xl font-serif font-normal text-white mb-6 text-left">
                Ready to Dominate Your Local & National Market?
              </h2>
              <p className="text-white/60 text-base md:text-lg leading-relaxed mb-8 text-left">
                Speak directly with Kormyx technical architects and digital growth leads to discuss custom software development, mobile apps, or local search dominance in your city.
              </p>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-white text-black px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-widest hover:bg-white/80 transition-colors inline-flex items-center gap-2"
              >
                Schedule Free Technical Strategy Call <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default LocationDirectory;
