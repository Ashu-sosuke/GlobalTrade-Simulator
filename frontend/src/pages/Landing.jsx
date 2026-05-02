import { Link } from 'react-router-dom';
import { Globe2, ArrowRight, ShieldCheck, Zap, Globe, MessageSquare } from 'lucide-react';
import { useEffect, useState } from 'react';

const Landing = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="overflow-x-hidden font-sans text-black">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-[#fefae0] overflow-hidden border-b-4 border-black">
        {/* Parallax Elements */}
        <div 
          className="absolute top-20 left-10 w-32 h-32 bg-pink-400 border-4 border-black shadow-neo -rotate-12 transition-transform duration-75"
          style={{ transform: `translateY(${scrollY * 0.2}px) rotate(-12deg)` }}
        />
        <div 
          className="absolute bottom-20 right-10 w-48 h-48 bg-cyan-400 border-4 border-black shadow-neo rotate-12 transition-transform duration-75"
          style={{ transform: `translateY(${-scrollY * 0.1}px) rotate(12deg)` }}
        />
        <div 
          className="absolute top-1/4 right-1/4 w-20 h-20 bg-yellow-400 border-4 border-black shadow-neo rotate-45 transition-transform duration-75"
          style={{ transform: `translateY(${scrollY * 0.3}px) rotate(45deg)` }}
        />

        <div className="relative z-10 text-center px-4">
          <div className="inline-block bg-yellow-300 border-4 border-black px-4 py-2 font-black text-xl mb-6 shadow-neo-hover uppercase tracking-widest">
            The Future of Global B2B
          </div>
          <h1 className="text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-8">
            TRADE <br />
            <span className="text-blue-500">WITHOUT</span> <br />
            LIMITS
          </h1>
          <p className="text-xl md:text-2xl font-bold max-w-2xl mx-auto mb-10 leading-tight">
            The first AI-powered international trade simulator where Buyers and Sellers negotiate, calculate profits, and simulate logistics in real-time.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <Link 
              to="/login" 
              className="bg-black text-white px-10 py-5 text-2xl font-black uppercase border-4 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all flex items-center gap-3 justify-center"
            >
              Start Trading <ArrowRight strokeWidth={4} />
            </Link>
            <Link 
              to="/register" 
              className="bg-white text-black px-10 py-5 text-2xl font-black uppercase border-4 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all flex items-center gap-3 justify-center"
            >
              Join Platform
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-[#fefae0] border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-black uppercase mb-16 border-b-4 border-black pb-4 inline-block">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <MessageSquare size={48} />, title: "AI Negotiation", desc: "Our AI assistant helps you craft perfect counter-offers and predicts deal success probability.", color: "bg-pink-300" },
              { icon: <ShieldCheck size={48} />, title: "Secure Trade", desc: "Immutable inquiry tracking and secure negotiation rooms for every deal.", color: "bg-green-300" },
              { icon: <Zap size={48} />, title: "Instant Logistics", desc: "Simulate global routes and predict delays using real-time AI modeling.", color: "bg-cyan-300" }
            ].map((f, i) => (
              <div key={i} className={`${f.color} border-4 border-black p-8 shadow-neo hover:-translate-y-2 transition-all`}>
                <div className="bg-white border-4 border-black p-4 inline-block mb-6 shadow-neo-hover">
                  {f.icon}
                </div>
                <h3 className="text-3xl font-black uppercase mb-4 tracking-tight">{f.title}</h3>
                <p className="text-lg font-bold leading-snug">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles Section */}
      <section className="py-24 bg-white border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <h2 className="text-6xl font-black uppercase mb-8 leading-none">Are you a <br /> <span className="text-pink-500">BUYER</span> or a <br /> <span className="text-blue-500">SELLER</span>?</h2>
            <p className="text-2xl font-bold mb-8">We've built specialized tools for both sides of the trade fence.</p>
          </div>
          <div className="md:w-1/2 grid grid-cols-1 gap-6 w-full">
            <div className="bg-white border-4 border-black p-8 shadow-neo">
              <h4 className="text-3xl font-black uppercase mb-4 flex items-center gap-3">
                <span className="bg-pink-300 border-2 border-black p-1">Buyer</span>
              </h4>
              <ul className="text-lg font-bold space-y-2">
                <li>• Browse Global Marketplace</li>
                <li>• Negotiate Prices with AI assistance</li>
                <li>• Calculate Net Margins & Duties</li>
              </ul>
            </div>
            <div className="bg-white border-4 border-black p-8 shadow-neo">
              <h4 className="text-3xl font-black uppercase mb-4 flex items-center gap-3">
                <span className="bg-blue-300 border-2 border-black p-1">Seller</span>
              </h4>
              <ul className="text-lg font-bold space-y-2">
                <li>• List Products Globally</li>
                <li>• Manage Inquiries & Deals</li>
                <li>• Analyze Buyer Offer Probability</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 text-3xl font-black uppercase tracking-tighter">
            <Globe2 className="w-10 h-10" strokeWidth={3} />
            GLOBALTRADE
          </div>
          <div className="flex gap-8 text-lg font-black uppercase tracking-widest">
            <Link to="/login" className="hover:text-yellow-300">Login</Link>
            <Link to="/register" className="hover:text-cyan-300">Register</Link>
            <a href="#" className="hover:text-pink-300">Twitter</a>
          </div>
          <div className="text-slate-500 font-bold">
            © 2026 GLOBALTRADE SIMULATOR. BRUTAL TRADING.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
