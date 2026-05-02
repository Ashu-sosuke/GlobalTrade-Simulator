import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    companyName: '',
    role: 'buyer',
    country: '',
    businessType: ''
  });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await register(
        formData.email, 
        formData.password, 
        formData.companyName, 
        formData.role,
        formData.country,
        formData.businessType
      );
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fefae0] font-sans p-4">
      <div className="w-full max-w-xl bg-white p-10 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-5xl font-black text-center text-black mb-2 tracking-tighter uppercase italic">Join the Trade</h2>
        <p className="text-black font-bold text-center mb-10 border-b-4 border-black pb-4 text-xl">Create your professional profile</p>
        
        {error && <div className="bg-red-400 text-black font-black p-4 text-lg mb-6 border-4 border-black shadow-neo-hover uppercase">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="md:col-span-2">
              <label className="block text-xl font-black text-black mb-2 uppercase italic">Company Name</label>
              <input 
                type="text" 
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all uppercase"
                placeholder="GLOBAL TRADING LTD"
                required
              />
            </div>
            <div>
              <label className="block text-xl font-black text-black mb-2 uppercase italic">Country</label>
              <input 
                type="text" 
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all uppercase"
                placeholder="UNITED STATES"
                required
              />
            </div>
            <div>
              <label className="block text-xl font-black text-black mb-2 uppercase italic">Business Type</label>
              <input 
                type="text" 
                name="businessType"
                value={formData.businessType}
                onChange={handleChange}
                className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all uppercase"
                placeholder="MANUFACTURER"
                required
              />
            </div>
            <div>
              <label className="block text-xl font-black text-black mb-2 uppercase italic">Email Address</label>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all"
                placeholder="CEO@COMPANY.COM"
                required
              />
            </div>
            <div>
              <label className="block text-xl font-black text-black mb-2 uppercase italic">Password</label>
              <input 
                type="password" 
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all"
                placeholder="********"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xl font-black text-black mb-4 uppercase italic">Your Role</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'buyer' })}
                className={`py-4 border-4 border-black font-black text-xl uppercase transition-all shadow-neo-hover ${formData.role === 'buyer' ? 'bg-pink-400 translate-x-[2px] translate-y-[2px] shadow-none' : 'bg-white hover:bg-pink-100'}`}
              >
                Buyer
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'seller' })}
                className={`py-4 border-4 border-black font-black text-xl uppercase transition-all shadow-neo-hover ${formData.role === 'seller' ? 'bg-blue-400 translate-x-[2px] translate-y-[2px] shadow-none' : 'bg-white hover:bg-blue-100'}`}
              >
                Seller
              </button>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-green-400 hover:bg-green-300 disabled:opacity-50 text-black font-black text-3xl py-5 border-4 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all mt-6 uppercase italic tracking-widest"
          >
            {loading ? 'Processing...' : 'Register Account'}
          </button>
        </form>

        <p className="mt-10 text-center text-xl font-bold">
          Already have an account? <Link to="/login" className="text-blue-600 underline font-black hover:text-blue-800 uppercase italic">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
