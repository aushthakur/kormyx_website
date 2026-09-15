import React from 'react';
import { Search, PenTool, Layout, BarChart } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Search Engine Optimization",
      description: "Data-driven SEO strategies to improve your organic visibility and drive high-quality traffic to your website.",
      icon: <Search className="w-6 h-6 text-white" />
    },
    {
      title: "Content Marketing",
      description: "Compelling, audience-focused content that builds brand authority and nurtures leads through the funnel.",
      icon: <PenTool className="w-6 h-6 text-white" />
    },
    {
      title: "Web Design & Development",
      description: "Fast, responsive, and conversion-optimized websites built on modern tech stacks.",
      icon: <Layout className="w-6 h-6 text-white" />
    },
    {
      title: "Paid Media",
      description: "Highly targeted ad campaigns across Google, Meta, and LinkedIn to maximize your ROI.",
      icon: <BarChart className="w-6 h-6 text-white" />
    }
  ];

  return (
    <section id="services" className="py-24 bg-black text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 text-left">
        <div className="text-left max-w-3xl mb-16">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6 text-left">
            Capabilities
          </h2>
          <p className="text-lg text-white/70 font-light text-left">
            We offer end-to-end digital solutions designed to help ambitious brands scale efficiently and sustainably.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-left">
          {services.map((service, index) => (
            <div key={index} className="bg-[#0A0A0A] p-8 rounded-2xl border border-white/10 hover:border-white/25 transition-all text-left">
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6 text-white">
                {service.icon}
              </div>
              <h3 className="text-xl font-medium text-white mb-3 text-left">
                {service.title}
              </h3>
              <p className="text-white/60 font-light leading-relaxed text-left">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
