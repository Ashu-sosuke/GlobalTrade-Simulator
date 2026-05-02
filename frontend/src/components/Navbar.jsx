import { Link } from 'react-router-dom';
import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../api';
import { Globe2, Calculator, Truck, LogOut, Bell, Store, LayoutDashboard, History } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [pendingCount, setPendingCount] = useState(0);

  // Poll pending inquiry count for sellers
  useEffect(() => {
    if (!user || user.role !== 'seller') return;

    const fetchCount = async () => {
      try {
        const res = await api.get('/seller/notifications');
        setPendingCount(res.data.pending_count);
      } catch {
        // ignore
      }
    };
    fetchCount();
    const interval = setInterval(fetchCount, 10000);
    return () => clearInterval(interval);
  }, [user]);

  if (!user) return null;

  const isSeller = user.role === 'seller';

  return (
    <nav className="bg-[#fefae0] border-b-4 border-black px-6 py-4 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 text-2xl font-black text-black tracking-tight">
        <Globe2 className="w-8 h-8" strokeWidth={3} />
        GLOBALTRADE
      </Link>
      
      <div className="flex items-center gap-6 text-sm font-bold text-black">
        {isSeller ? (
          <>
            <Link to="/" className="flex items-center gap-1 border-2 border-transparent hover:border-black hover:bg-cyan-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
              <LayoutDashboard className="w-4 h-4" strokeWidth={3} /> Dashboard
            </Link>
            <Link to="/marketplace" className="flex items-center gap-1 border-2 border-transparent hover:border-black hover:bg-yellow-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
              <Store className="w-4 h-4" strokeWidth={3} /> Marketplace
            </Link>
            {/* Notification badge */}
            {pendingCount > 0 && (
              <Link to="/" className="relative border-2 border-transparent hover:border-black hover:bg-yellow-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
                <Bell className="w-5 h-5" strokeWidth={3} />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-black w-5 h-5 flex items-center justify-center border-2 border-black rounded-full">
                  {pendingCount > 9 ? '9+' : pendingCount}
                </span>
              </Link>
            )}
          </>
        ) : (
          <Link to="/" className="border-2 border-transparent hover:border-black hover:bg-yellow-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">Marketplace</Link>
        )}
        
        <Link to="/tools/profit" className="flex items-center gap-1 border-2 border-transparent hover:border-black hover:bg-green-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
          <Calculator className="w-4 h-4" strokeWidth={3} /> Profit Calc
        </Link>
        <Link to="/tools/logistics" className="flex items-center gap-1 border-2 border-transparent hover:border-black hover:bg-purple-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
          <Truck className="w-4 h-4" strokeWidth={3} /> Logistics
        </Link>
        <Link to="/history" className="flex items-center gap-1 border-2 border-transparent hover:border-black hover:bg-pink-300 px-3 py-1 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
          <History className="w-4 h-4" strokeWidth={3} /> History
        </Link>
        
        <div className="flex items-center gap-4 ml-4 border-l-4 border-black pl-4">
          <span className="text-black font-bold">
            {user.company_name} <span className="text-xs px-2 py-1 bg-cyan-300 border-2 border-black ml-2 font-black shadow-neo-hover">{user.role.toUpperCase()}</span>
          </span>
          <button onClick={logout} className="p-1 border-2 border-transparent hover:border-black hover:bg-red-400 transition-all shadow-[0px_0px_0px_rgba(0,0,0,1)] hover:shadow-neo hover:-translate-y-0.5">
            <LogOut className="w-5 h-5" strokeWidth={3} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
