import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import FinalCTA from '../components/FinalCTA';
import SEO from '../components/SEO';
import { ArrowRight, Clock } from 'lucide-react';
import { blogData } from '../data/blogData';

const Blog = () => {
  const blogImages = [
    "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=2070&auto=format&fit=crop"
  ];

  const blogPosts = Object.keys(blogData).map((id, index) => ({
    id: id,
    title: blogData[id].title,
    category: blogData[id].category,
    readTime: blogData[id].readTime,
    excerpt: blogData[id].description,
    image: blogImages[index % blogImages.length]
  }));

  const [dbBlogs, setDbBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchDbBlogs = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
        const response = await axios.get(`${apiUrl}/api/blogs`);
        // Map DB blogs to match the structure of hardcoded blogs
        const formattedDbBlogs = response.data.map(b => ({
          id: b._id, // MongoDB String ID
          title: b.title,
          category: b.category,
          readTime: b.readTime,
          excerpt: b.description,
          image: b.imageUrl ? `${apiUrl}${b.imageUrl}` : "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?q=80&w=2074&auto=format&fit=crop"
        }));
        setDbBlogs(formattedDbBlogs);
      } catch (err) {
        console.error("Error fetching dynamic blogs", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDbBlogs();
  }, []);

  const allBlogs = [...dbBlogs, ...blogPosts]; // DB blogs appear first

  return (
    <div className="bg-[#050505] min-h-screen text-white font-sans selection:bg-white/20">
      <SEO 
        title="Blog | Kormyx"
        description="Expert advice on digital marketing, web development, and scaling your business."
        canonicalUrl="/blog"
        breadcrumbs={[{ name: "Blog", url: "/blog" }]}
      />
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="max-w-screen-xl mx-auto px-6 md:px-12">
          {/* Header */}
          <div className="mb-16 md:mb-24 animate-fade-up">
            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6">
              Insights & <span className="text-white font-medium">Strategies</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl font-light">
              Expert advice on digital marketing, web development, and scaling your business in the modern digital landscape.
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {loading ? (
                <div className="col-span-full text-left py-20 text-white/50">Loading articles...</div>
              ) : (
                allBlogs.map((post) => (
                  <article key={post.id} className="group bg-[#0A0A0A] border border-white/10 overflow-hidden hover:border-white/30 transition-all duration-300">
                    <div className="relative h-64 overflow-hidden">
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="bg-white text-black text-xs font-bold uppercase tracking-widest px-3 py-1">
                          {post.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <div className="flex items-center gap-2 text-white/50 text-sm mb-4">
                        <Clock size={14} />
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="text-2xl font-light leading-tight mb-4 group-hover:text-gray-300 transition-colors">
                        {post.title}
                      </h2>
                      <p className="text-white/60 font-light text-sm mb-8 line-clamp-3">
                        {post.excerpt}
                      </p>
                      
                      <Link 
                        to={`/blog/${post.id}`}
                        className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest hover:gap-4 transition-all"
                      >
                        Read Article <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                ))
              )}
          </div>
        </div>
      </main>

      <FinalCTA />
      <Footer />
    </div>
  );
};

export default Blog;
