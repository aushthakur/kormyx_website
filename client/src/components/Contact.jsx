import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'SEO',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', service: 'SEO', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="py-24 bg-black text-white transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-start text-left">
        <div className="text-left">
          <h2 className="text-3xl md:text-5xl font-light tracking-tight text-white mb-6 text-left">
            Ready to scale? <br/> Let's talk.
          </h2>
          <p className="text-lg text-white/70 font-light mb-8 max-w-md text-left">
            Whether you need a complete website overhaul or a targeted SEO campaign, our team is ready to help you achieve your goals.
          </p>
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                📍
              </div>
              <p className="text-white/80 text-left">Delhi NCR & Pan-India</p>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                ✉️
              </div>
              <p className="text-white/80 text-left">hello@kormyx.com</p>
            </div>
          </div>
        </div>

        <div className="bg-[#0A0A0A] p-8 md:p-10 rounded-2xl border border-white/10 text-left">
          <form onSubmit={handleSubmit} className="space-y-6 text-left">
            <div className="text-left">
              <label className="block text-sm font-medium text-white/80 mb-2 text-left">Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white/40"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="text-left">
              <label className="block text-sm font-medium text-white/80 mb-2 text-left">Email</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white/40"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div className="text-left">
              <label className="block text-sm font-medium text-white/80 mb-2 text-left">Interested In</label>
              <select 
                className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white/40"
                value={formData.service}
                onChange={e => setFormData({...formData, service: e.target.value})}
              >
                <option value="Website Development" className="bg-black text-white">Website Development (Under ₹50k / Custom)</option>
                <option value="SaaS Development" className="bg-black text-white">SaaS Development</option>
                <option value="App Development" className="bg-black text-white">App Development</option>
                <option value="SEO & Paid Ads" className="bg-black text-white">SEO & Paid Ads</option>
                <option value="Brand Positioning" className="bg-black text-white">Brand Positioning</option>
              </select>
            </div>
            <div className="text-left">
              <label className="block text-sm font-medium text-white/80 mb-2 text-left">Message</label>
              <textarea 
                rows="4"
                className="w-full px-4 py-3 rounded-md bg-white/5 border border-white/15 text-white focus:outline-none focus:border-white/40"
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-white text-black hover:bg-gray-200 px-6 py-4 rounded-md font-bold uppercase tracking-widest transition-colors"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && <p className="text-white text-sm text-left">Message sent successfully!</p>}
            {status === 'error' && <p className="text-white/60 text-sm text-left">An error occurred. Please try again.</p>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
