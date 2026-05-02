import { useState, useEffect } from 'react';
import api from '../api';
import { PackageSearch, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching products', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleInquiry = async (productId) => {
    try {
      const res = await api.post('/inquiries', {
        product_id: productId,
        initial_message: "Hi, I am interested in ordering this product. Can we negotiate the price?",
        requested_quantity: 1000
      });
      navigate(`/negotiation/${res.data.id}`);
    } catch (err) {
      alert("Failed to create inquiry");
    }
  };

  if (loading) return <div className="flex justify-center items-center h-64 text-2xl font-black text-black uppercase tracking-widest">Loading market...</div>;

  // Group products by seller_business_type
  const groupedProducts = products.reduce((acc, product) => {
    const type = product.seller_business_type || 'Other';
    if (!acc[type]) acc[type] = [];
    acc[type].push(product);
    return acc;
  }, {});

  const sellerTypes = Object.keys(groupedProducts).sort();

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <div className="mb-12 border-b-4 border-black pb-4">
        <h1 className="text-5xl md:text-6xl font-black text-black mb-2 uppercase tracking-tight">Global Marketplace</h1>
        <p className="text-xl font-bold text-black bg-yellow-300 inline-block px-2 border-2 border-black shadow-neo-hover">Discover and negotiate bulk trade deals securely.</p>
      </div>

      {products.length === 0 ? (
        <div className="text-center py-20 bg-white border-4 border-black shadow-neo">
          <PackageSearch className="w-20 h-20 text-black mx-auto mb-6" strokeWidth={3} />
          <h3 className="text-3xl font-black text-black uppercase mb-2">No products found</h3>
          <p className="text-black font-bold text-lg">The marketplace is currently empty. Run the seeder script!</p>
        </div>
      ) : (
        <div className="space-y-16">
          {sellerTypes.map(type => (
            <div key={type} className="flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <h2 className="text-4xl font-black text-black uppercase tracking-tighter bg-white border-4 border-black px-4 py-2 shadow-neo">
                  {type}s
                </h2>
                <div className="h-1 flex-grow bg-black"></div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {groupedProducts[type].map(product => (
                  <div key={product.id} className="bg-white border-4 border-black shadow-neo hover:-translate-y-1 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-all flex flex-col">
                    <div className={`h-48 ${type === 'Manufacturer' ? 'bg-pink-300' : type === 'Wholesaler' ? 'bg-cyan-300' : 'bg-green-300'} border-b-4 border-black flex items-center justify-center relative`}>
                      <PackageSearch className="w-16 h-16 text-black" strokeWidth={2} />
                      <div className="absolute top-3 right-3 bg-yellow-300 text-black text-xs px-3 py-1 font-black border-2 border-black uppercase shadow-neo-hover">
                        {product.category}
                      </div>
                      <div className="absolute bottom-3 left-3 bg-white text-black text-[10px] px-2 py-1 font-black border-2 border-black uppercase">
                        By {product.seller_company_name}
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-2xl font-black text-black mb-2 uppercase">{product.name}</h3>
                      <p className="text-black font-bold mb-6 flex-grow line-clamp-3">{product.description}</p>
                      
                      <div className="flex justify-between items-end mb-6">
                        <div>
                          <p className="text-sm font-black text-black uppercase tracking-wider mb-1">Unit Price</p>
                          <p className="text-2xl font-black text-black bg-green-300 border-2 border-black px-2 inline-block shadow-neo-hover">${product.price_per_unit}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-black text-black uppercase tracking-wider mb-1">MOQ</p>
                          <p className="text-lg font-black text-black bg-white border-2 border-black px-2 inline-block">{product.moq} units</p>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => handleInquiry(product.id)}
                        className="w-full flex items-center justify-center gap-2 bg-blue-400 hover:bg-blue-300 text-black font-black py-3 border-4 border-black transition-all shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover uppercase tracking-wider text-lg mt-auto"
                      >
                        Start Inquiry <ArrowRight className="w-6 h-6" strokeWidth={3} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
