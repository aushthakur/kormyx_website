import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PlatformFeatures from '../components/squarespace/PlatformFeatures';
import GrowBusiness from '../components/squarespace/GrowBusiness';
import AboutSnippet from '../components/AboutSnippet';
import GettingStarted from '../components/squarespace/GettingStarted';
import HomeSEOContent from '../components/HomeSEOContent';
import FAQ from '../components/FAQ';
import Footer from '../components/Footer';
import SEO from '../components/SEO';

const Home = () => {
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can I get professional website development under ₹50,000 in India without sacrificing quality?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Kormyx offers our Starter Launchpad package engineered specifically under ₹50,000. Built with Next.js 15, Tailwind CSS, and edge hosting, we deliver sub-150ms TTFB and 95+ Core Web Vitals scores."
        }
      },
      {
        "@type": "Question",
        "name": "Why do typical ₹10,000 to ₹15,000 website development offers in Delhi NCR fail?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Budget sites rely on bloated, insecure WordPress themes and shared servers taking 4 to 8 seconds to load on mobile. Google actively deprioritizes slow sites, causing over 65% of visitors to bounce."
        }
      },
      {
        "@type": "Question",
        "name": "How does Kormyx engineer websites for sub-150ms TTFB across Indian mobile networks?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We deploy frontend assets across Cloudflare and AWS edge nodes located in Delhi NCR, Mumbai, and Chennai with modern AVIF/WebP image pipelines and Server-Side Rendering (SSR)."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-gray-200 selection:text-black">
      <SEO 
        title="Kormyx | Website Development Under ₹50,000, App & SaaS Agency India"
        description="Kormyx is an elite technology agency offering custom website development under ₹50,000, high-scale SaaS platforms, mobile apps, and local SEO across Delhi NCR & Pan-India."
        canonicalUrl="/"
        keywords={[
          "website development under 50000",
          "web design company India",
          "website development under 50k",
          "affordable web development India",
          "website development Delhi NCR",
          "web design company Gurgaon",
          "app development Noida",
          "SaaS platform engineering India",
          "Next.js web development agency",
          "custom software company Bangalore"
        ]}
        schemas={[homeFaqSchema]}
      />
      <Navbar />
      <main>
        <Hero />
        <AboutSnippet />
        <PlatformFeatures />
        <GrowBusiness />
        <GettingStarted />
        {/* Massive SEO, AEO & GEO Knowledge and Packages Section */}
        <HomeSEOContent />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
