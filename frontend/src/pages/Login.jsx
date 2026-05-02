import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('buyer@example.com');
  const [password, setPassword] = useState('password123');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Invalid credentials or server not running.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#fefae0] font-sans p-4">
      <div className="w-full max-w-md bg-white p-10 border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-5xl font-black text-center text-black mb-2 tracking-tighter uppercase italic">Welcome</h2>
        <p className="text-black font-bold text-center mb-10 border-b-4 border-black pb-4 text-xl">Sign in to your account</p>
        
        {error && <div className="bg-red-400 text-black font-black p-4 text-lg mb-6 border-4 border-black shadow-neo-hover uppercase">{error}</div>}
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-xl font-black text-black mb-2 uppercase italic">Email Address</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all"
              placeholder="CEO@COMPANY.COM"
              required
            />
          </div>
          <div>
            <label className="block text-xl font-black text-black mb-2 uppercase italic">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-yellow-100 border-4 border-black px-4 py-4 text-black font-black text-xl focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all"
              placeholder="********"
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-black text-3xl py-5 border-4 border-black shadow-neo hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-none transition-all mt-6 uppercase italic tracking-widest"
          >
            Sign In
          </button>
        </form>

        <p className="mt-10 text-center text-xl font-bold">
          New here? <Link to="/register" className="text-pink-600 underline font-black hover:text-pink-800 uppercase italic">Register now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
