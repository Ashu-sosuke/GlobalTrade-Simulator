import { useState } from 'react';
import api from '../api';
import { Truck, MapPin, Clock, DollarSign, AlertTriangle } from 'lucide-react';

const LogisticsSimulator = () => {
  const [origin, setOrigin] = useState('Shenzhen, China');
  const [destination, setDestination] = useState('Hamburg, Germany');
  const [result, setResult] = useState(null);
  const [simulating, setSimulating] = useState(false);

  const handleSimulate = async (e) => {
    e.preventDefault();
    setSimulating(true);
    setResult(null);
    try {
      const res = await api.post('/ai/logistics', { origin, destination });
      setTimeout(() => {
        setResult(res.data);
        setSimulating(false);
      }, 1500); // Fake delay for animation
    } catch (err) {
      alert("Simulation failed");
      setSimulating(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <h1 className="text-5xl md:text-6xl font-black mb-8 flex items-center gap-4 text-black uppercase tracking-tight">
        <Truck className="w-12 h-12 text-black" strokeWidth={3} /> Smart Route Simulator
      </h1>

      <div className="bg-pink-300 p-8 border-4 border-black mb-12 shadow-neo relative">
        <form onSubmit={handleSimulate} className="relative z-10 flex flex-col md:flex-row gap-6 items-end">
          <div className="flex-1 w-full">
            <label className="block text-lg font-black text-black mb-2 uppercase tracking-wide">Origin Port/City</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-6 h-6 text-black" strokeWidth={2} />
              <input 
                type="text" 
                value={origin} 
                onChange={(e) => setOrigin(e.target.value)} 
                className="w-full bg-white border-4 border-black py-3 pl-12 pr-4 text-black font-bold focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" 
                required 
              />
            </div>
          </div>
          
          <div className="hidden md:block pb-3 text-black">
            <Truck className="w-8 h-8" strokeWidth={3} />
          </div>

          <div className="flex-1 w-full">
            <label className="block text-lg font-black text-black mb-2 uppercase tracking-wide">Destination Port/City</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-6 h-6 text-black" strokeWidth={2} />
              <input 
                type="text" 
                value={destination} 
                onChange={(e) => setDestination(e.target.value)} 
                className="w-full bg-white border-4 border-black py-3 pl-12 pr-4 text-black font-bold focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" 
                required 
              />
            </div>
          </div>
          
          <button 
            type="submit" 
            disabled={simulating}
            className="w-full md:w-auto bg-cyan-400 hover:bg-cyan-300 disabled:opacity-50 disabled:translate-x-0 disabled:translate-y-0 text-black font-black text-xl py-3 px-8 border-4 border-black transition-all shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover uppercase tracking-wider h-[56px]"
          >
            {simulating ? 'Calculating...' : 'Simulate'}
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white border-4 border-black shadow-neo p-8">
          <h3 className="text-4xl font-black mb-8 text-black border-b-4 border-black pb-4 uppercase tracking-tight">Simulation Results</h3>
          
          <div className="mb-10">
            <p className="text-lg font-black text-black mb-2 uppercase tracking-wide">Simulated Route Path</p>
            <div className="flex flex-wrap items-center gap-3 text-xl font-black bg-yellow-300 p-6 border-4 border-black shadow-neo-hover">
              {result.route_path.split(' -> ').map((node, i, arr) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-black uppercase">{node}</span>
                  {i < arr.length - 1 && <span className="text-black mx-1">→</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-blue-300 p-6 border-4 border-black shadow-neo-hover">
              <Clock className="w-8 h-8 text-black mb-4" strokeWidth={3} />
              <p className="text-sm font-black text-black uppercase mb-1">Est. Time</p>
              <p className="text-3xl font-black text-black">{result.estimated_time_days} Days</p>
            </div>
            
            <div className="bg-green-300 p-6 border-4 border-black shadow-neo-hover">
              <DollarSign className="w-8 h-8 text-black mb-4" strokeWidth={3} />
              <p className="text-sm font-black text-black uppercase mb-1">Est. Cost</p>
              <p className="text-3xl font-black text-black">${result.estimated_cost}</p>
            </div>

            <div className={`col-span-1 md:col-span-2 p-6 border-4 border-black shadow-neo-hover ${result.delay_prediction_days > 0 ? 'bg-red-400' : 'bg-emerald-400'}`}>
              <AlertTriangle className={`w-8 h-8 text-black mb-4`} strokeWidth={3} />
              <p className="text-sm font-black text-black uppercase mb-1">AI Delay Prediction</p>
              <p className="text-3xl font-black text-black uppercase">
                {result.delay_prediction_days > 0 
                  ? `High Risk: +${result.delay_prediction_days} days` 
                  : 'Low Risk: On-time'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogisticsSimulator;
