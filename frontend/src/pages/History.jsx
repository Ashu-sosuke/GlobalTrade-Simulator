import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Clock, CheckCircle2, XCircle, ArrowRight, Package, User } from 'lucide-react';

const STATUS_STYLES = {
  pending:     'bg-yellow-300 text-black',
  negotiating: 'bg-blue-300 text-black',
  accepted:    'bg-green-400 text-black',
  rejected:    'bg-red-400 text-black',
};

const History = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get('/inquiries');
        // Sort by most recent first
        const sorted = res.data.sort((a, b) => {
          const aTime = new Date(a.messages?.[0]?.timestamp || 0);
          const bTime = new Date(b.messages?.[0]?.timestamp || 0);
          return bTime - aTime;
        });
        setHistory(sorted);
      } catch (err) {
        console.error("Error fetching history:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-64 text-2xl font-black text-black uppercase tracking-widest p-20">
      Loading Trade History...
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8">
      <div className="mb-10 border-b-8 border-black pb-4">
        <h1 className="text-6xl font-black text-black uppercase tracking-tight italic">Trade History</h1>
        <p className="text-xl font-bold text-black mt-2">
          Review your past negotiations, finalized orders, and closed deals.
        </p>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-20 bg-white border-4 border-black shadow-neo">
          <Clock className="w-20 h-20 text-black mx-auto mb-6 opacity-20" strokeWidth={2} />
          <h2 className="text-3xl font-black uppercase mb-4 text-black">No History Found</h2>
          <p className="text-lg font-bold text-gray-600 mb-8 max-w-md mx-auto">
            You haven't started any negotiations yet. Browse the marketplace to start trading!
          </p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-cyan-300 hover:bg-cyan-200 text-black font-black uppercase px-8 py-4 border-4 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
          >
            Go to Marketplace
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {history.map((item) => {
            const lastMsg = item.messages?.[item.messages.length - 1];
            const finalPrice = lastMsg?.offered_price || item.base_price;
            const totalValue = finalPrice * item.requested_quantity;
            const partnerName = user.role === 'buyer' ? item.seller_company : item.buyer_name;

            return (
              <div 
                key={item.id}
                className="bg-white border-4 border-black shadow-neo hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col md:flex-row overflow-hidden"
              >
                {/* Status Bar */}
                <div className={`w-full md:w-4 ${STATUS_STYLES[item.status]?.split(' ')[0]} flex-shrink-0 border-b-4 md:border-b-0 md:border-r-4 border-black`} />
                
                <div className="flex-grow p-6">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-3 flex-wrap">
                        <span className={`px-4 py-1 text-xs font-black uppercase border-2 border-black ${STATUS_STYLES[item.status]}`}>
                          {item.status}
                        </span>
                        <h2 className="text-2xl font-black text-black uppercase tracking-tight">{item.product_name}</h2>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8 mt-4">
                        <div className="flex items-center gap-3">
                          <div className="bg-yellow-300 border-2 border-black p-2">
                            {user.role === 'buyer' ? <Package className="w-5 h-5" /> : <User className="w-5 h-5" />}
                          </div>
                          <div>
                            <p className="text-[10px] font-black uppercase text-gray-500 leading-none mb-1">
                              {user.role === 'buyer' ? 'Seller' : 'Buyer'}
                            </p>
                            <p className="font-bold text-black">{partnerName}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="bg-pink-300 border-2 border-black p-2 text-xl font-black">#</div>
                          <div>
                            <p className="text-[10px] font-black uppercase text-gray-500 leading-none mb-1">Quantity</p>
                            <p className="font-bold text-black">{item.requested_quantity.toLocaleString()} Units</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className="bg-cyan-300 border-2 border-black p-2 text-xl font-black">$</div>
                          <div>
                            <p className="text-[10px] font-black uppercase text-gray-500 leading-none mb-1">
                              {item.status === 'accepted' ? 'Final Value' : 'Potential Value'}
                            </p>
                            <p className="font-black text-xl text-black">${totalValue.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                      <div className="text-right hidden lg:block mr-4">
                        <p className="text-xs font-black uppercase text-gray-400">Negotiated On</p>
                        <p className="font-bold text-black">{new Date(item.messages?.[0]?.timestamp).toLocaleDateString()}</p>
                      </div>
                      <button 
                        onClick={() => navigate(`/negotiation/${item.id}`)}
                        className="w-full sm:w-auto bg-black text-white hover:bg-gray-800 font-black uppercase px-8 py-4 border-4 border-black shadow-neo-hover flex items-center justify-center gap-3 tracking-widest transition-all"
                      >
                        Details <ArrowRight className="w-6 h-6 text-white" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default History;
