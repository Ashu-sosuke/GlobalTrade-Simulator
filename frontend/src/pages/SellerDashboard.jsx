import { useState, useEffect, useContext, useRef } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import {
  Package, TrendingUp, Clock, Handshake, XCircle,
  DollarSign, Flame, ArrowRight, Bell, MapPin,
  BarChart3, Eye, MessageSquare
} from 'lucide-react';

const HEAT_CONFIG = {
  hot:  { icon: '🔥', label: 'HOT',  bg: 'bg-red-300' },
  warm: { icon: '🟡', label: 'WARM', bg: 'bg-yellow-300' },
  cold: { icon: '⚪', label: 'COLD', bg: 'bg-gray-200' },
};

const STATUS_STYLES = {
  pending:     'bg-yellow-300 text-black',
  negotiating: 'bg-blue-300 text-black',
  accepted:    'bg-green-300 text-black',
  rejected:    'bg-red-300 text-black',
};

const SellerDashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('inquiries'); // 'inquiries' | 'products'
  const lastPendingCount = useRef(0);
  const isFirstLoad = useRef(true);

  // -- Fetch dashboard data --
  const fetchDashboard = async () => {
    try {
      const res = await api.get('/seller/dashboard');
      setDashboard(res.data);
    } catch (err) {
      console.error('Error fetching seller dashboard', err);
    } finally {
      setLoading(false);
    }
  };

  // -- Poll for new inquiry notifications --
  const pollNotifications = async () => {
    try {
      const res = await api.get('/seller/notifications');
      const { pending_count, latest_pending } = res.data;

      // Show toast only if pending count increased (not on first load)
      if (!isFirstLoad.current && pending_count > lastPendingCount.current) {
        const diff = pending_count - lastPendingCount.current;
        if (latest_pending) {
          toast.custom((t) => (
            <div
              className={`${t.visible ? 'animate-enter' : 'animate-leave'}
                bg-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] p-5 max-w-md cursor-pointer`}
              onClick={() => {
                toast.dismiss(t.id);
                navigate(`/negotiation/${latest_pending.inquiry_id}`);
              }}
            >
              <div className="flex items-start gap-3">
                <div className="bg-yellow-300 border-2 border-black p-2">
                  <Bell className="w-6 h-6 text-black" strokeWidth={3} />
                </div>
                <div className="flex-1">
                  <p className="font-black text-black text-lg uppercase">
                    {diff > 1 ? `${diff} New Inquiries!` : 'New Inquiry!'}
                  </p>
                  <p className="font-bold text-black mt-1">
                    <span className="bg-pink-200 px-1 border border-black">{latest_pending.buyer_company}</span>
                    {' '}wants <span className="font-black">{latest_pending.requested_quantity}</span> units of
                  </p>
                  <p className="font-black text-black mt-1 text-base">{latest_pending.product_name}</p>
                  <p className="text-sm font-bold text-gray-600 mt-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {latest_pending.buyer_country}
                  </p>
                </div>
              </div>
            </div>
          ), { duration: 6000 });

          // Refresh dashboard data
          fetchDashboard();
        }
      }
      lastPendingCount.current = pending_count;
      isFirstLoad.current = false;
    } catch (err) {
      // Silently ignore polling errors
    }
  };

  useEffect(() => {
    fetchDashboard();
    pollNotifications();

    // Poll every 10 seconds for new inquiries
    const interval = setInterval(pollNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 text-2xl font-black text-black uppercase tracking-widest">
        Loading Seller Dashboard...
      </div>
    );
  }

  if (!dashboard) {
    return (
      <div className="text-center py-20 bg-white border-4 border-black shadow-neo max-w-2xl mx-auto mt-12">
        <XCircle className="w-16 h-16 text-black mx-auto mb-4" strokeWidth={3} />
        <h3 className="text-2xl font-black uppercase">Could not load dashboard</h3>
      </div>
    );
  }

  const { kpi, product_performance, recent_inquiries } = dashboard;

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: 'transparent', boxShadow: 'none', padding: 0 },
        }}
      />

      {/* ── Header ────────────────────────────────────────── */}
      <div className="mb-10 border-b-4 border-black pb-4 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <h1 className="text-5xl md:text-6xl font-black text-black uppercase tracking-tight">
            Seller Command Center
          </h1>
          <p className="text-xl font-bold text-black bg-cyan-300 inline-block px-2 border-2 border-black shadow-neo-hover mt-2">
            {user?.company_name} — Market Intelligence
          </p>
        </div>
        <button
          onClick={fetchDashboard}
          className="bg-green-300 hover:bg-green-200 text-black font-black uppercase px-6 py-3 border-4 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover transition-all tracking-wider"
        >
          Refresh Data
        </button>
      </div>

      {/* ── KPI Cards ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        <KPICard icon={<Package />} label="Products" value={kpi.total_products} bg="bg-pink-300" />
        <KPICard icon={<Eye />} label="Total Inquiries" value={kpi.total_inquiries} bg="bg-purple-300" />
        <KPICard icon={<Bell />} label="New Pending" value={kpi.pending_new} bg="bg-red-400" />
        <KPICard icon={<Clock />} label="Total Pending" value={kpi.pending} bg="bg-yellow-300" />
        <KPICard icon={<TrendingUp />} label="Negotiating" value={kpi.negotiating} bg="bg-blue-300" />
        <KPICard icon={<Handshake />} label="Deals Closed" value={kpi.accepted} bg="bg-green-300" />
        <KPICard icon={<DollarSign />} label="Revenue Potential" value={`$${kpi.revenue_potential.toLocaleString()}`} bg="bg-orange-300" />
      </div>

      {/* ── Tab Switcher ──────────────────────────────────── */}
      <div className="flex gap-0 mb-8">
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`flex items-center gap-2 px-8 py-4 font-black uppercase tracking-wider text-lg border-4 border-black transition-all
            ${activeTab === 'inquiries'
              ? 'bg-yellow-300 shadow-neo -translate-y-1 z-10'
              : 'bg-white hover:bg-yellow-100'
            }`}
        >
          <MessageSquare className="w-5 h-5" strokeWidth={3} />
          Incoming Inquiries ({recent_inquiries.length})
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`flex items-center gap-2 px-8 py-4 font-black uppercase tracking-wider text-lg border-4 border-black border-l-0 transition-all
            ${activeTab === 'products'
              ? 'bg-cyan-300 shadow-neo -translate-y-1 z-10'
              : 'bg-white hover:bg-cyan-100'
            }`}
        >
          <BarChart3 className="w-5 h-5" strokeWidth={3} />
          Product Performance ({product_performance.length})
        </button>
      </div>

      {/* ── Inquiries Tab ─────────────────────────────────── */}
      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          {recent_inquiries.length === 0 ? (
            <div className="text-center py-16 bg-white border-4 border-black shadow-neo">
              <Bell className="w-16 h-16 text-black mx-auto mb-4" strokeWidth={2} />
              <h3 className="text-2xl font-black uppercase mb-2">No Inquiries Yet</h3>
              <p className="font-bold text-lg">When buyers express interest, their inquiries will appear here.</p>
            </div>
          ) : (
            recent_inquiries.map((inq) => (
              <div
                key={inq.id}
                className="bg-white border-4 border-black shadow-neo hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all"
              >
                <div className="flex flex-col md:flex-row">
                  {/* Status strip */}
                  <div className={`w-full md:w-2 ${STATUS_STYLES[inq.status]?.split(' ')[0] || 'bg-gray-300'} flex-shrink-0`} />

                  <div className="flex-grow p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2 flex-wrap">
                          <span className={`px-3 py-1 text-xs font-black uppercase border-2 border-black ${STATUS_STYLES[inq.status]}`}>
                            {inq.status}
                          </span>
                          {!inq.is_read && inq.status === 'pending' && (
                            <span className="bg-red-500 text-white px-2 py-1 text-[10px] font-black border-2 border-black shadow-[2px_2px_0px_rgba(0,0,0,1)] animate-pulse">
                              NEW
                            </span>
                          )}
                          <h3 className="text-xl font-black text-black uppercase">{inq.product_name}</h3>
                        </div>

                        <div className="flex flex-wrap gap-x-6 gap-y-2 text-base font-bold text-black mt-2">
                          <span className="flex items-center gap-1">
                            <span className="bg-pink-200 px-2 border border-black">{inq.buyer_company}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" strokeWidth={3} /> {inq.buyer_country}
                          </span>
                          <span>
                            Qty: <span className="font-black bg-white px-2 border border-black">{inq.requested_quantity.toLocaleString()}</span>
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" strokeWidth={3} /> {inq.message_count} messages
                          </span>
                        </div>

                        {inq.last_message && (
                          <p className="mt-3 text-base font-bold text-gray-700 italic border-l-4 border-black pl-3 bg-yellow-50">
                            "{inq.last_message.length > 100 ? inq.last_message.slice(0, 100) + '...' : inq.last_message}"
                          </p>
                        )}
                      </div>

                      <button
                        onClick={() => navigate(`/negotiation/${inq.id}`)}
                        className="flex items-center gap-2 bg-blue-400 hover:bg-blue-300 text-black font-black uppercase px-6 py-3 border-4 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover transition-all whitespace-nowrap"
                      >
                        {inq.status === 'pending' ? 'Respond' : 'Negotiate'}
                        <ArrowRight className="w-5 h-5" strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ── Products Tab ──────────────────────────────────── */}
      {activeTab === 'products' && (
        <div className="bg-white border-4 border-black shadow-neo overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-cyan-300 border-b-4 border-black">
                  <th className="text-left p-4 font-black uppercase tracking-wider text-sm">Product</th>
                  <th className="text-left p-4 font-black uppercase tracking-wider text-sm">Category</th>
                  <th className="text-center p-4 font-black uppercase tracking-wider text-sm">Price</th>
                  <th className="text-center p-4 font-black uppercase tracking-wider text-sm">Stock</th>
                  <th className="text-center p-4 font-black uppercase tracking-wider text-sm">Inquiries</th>
                  <th className="text-center p-4 font-black uppercase tracking-wider text-sm">Qty Demanded</th>
                  <th className="text-center p-4 font-black uppercase tracking-wider text-sm">Demand</th>
                </tr>
              </thead>
              <tbody>
                {product_performance.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-12 font-black text-lg uppercase">
                      No products listed yet.
                    </td>
                  </tr>
                ) : (
                  product_performance.map((p, idx) => {
                    const heat = HEAT_CONFIG[p.heat] || HEAT_CONFIG.cold;
                    return (
                      <tr key={p.id} className={`border-b-2 border-black ${idx % 2 === 0 ? 'bg-white' : 'bg-yellow-50'} hover:bg-yellow-100 transition-colors`}>
                        <td className="p-4">
                          <p className="font-black text-black text-base">{p.name}</p>
                          <p className="text-sm font-bold text-gray-500 flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3" /> {p.origin_country}
                          </p>
                        </td>
                        <td className="p-4">
                          <span className="bg-purple-200 px-2 py-1 border border-black text-xs font-black uppercase">
                            {p.category}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className="font-black text-lg bg-green-200 px-2 border border-black">
                            ${p.price_per_unit}
                          </span>
                        </td>
                        <td className="p-4 text-center font-black text-base">
                          {p.available_quantity.toLocaleString()}
                        </td>
                        <td className="p-4 text-center">
                          <span className="bg-blue-200 px-3 py-1 border-2 border-black font-black text-lg">
                            {p.inquiry_count}
                          </span>
                        </td>
                        <td className="p-4 text-center font-black text-base">
                          {p.total_qty_demanded.toLocaleString()}
                        </td>
                        <td className="p-4 text-center">
                          <span className={`px-3 py-1 border-2 border-black font-black text-sm uppercase ${heat.bg}`}>
                            {heat.icon} {heat.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

/* ── KPI Card Component ──────────────────────────────── */
const KPICard = ({ icon, label, value, bg }) => (
  <div className={`${bg} border-4 border-black shadow-neo p-5 flex flex-col items-center justify-center text-center hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all`}>
    <div className="mb-2 text-black [&>svg]:w-7 [&>svg]:h-7 [&>svg]:stroke-[3]">
      {icon}
    </div>
    <p className="text-2xl md:text-3xl font-black text-black">{value}</p>
    <p className="text-xs font-black uppercase tracking-widest mt-1 text-black">{label}</p>
  </div>
);

export default SellerDashboard;
