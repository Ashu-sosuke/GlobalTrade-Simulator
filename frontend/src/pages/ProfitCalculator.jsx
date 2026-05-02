import { useState } from 'react';
import api from '../api';
import { Calculator, DollarSign, Percent } from 'lucide-react';

const ProfitCalculator = () => {
  const [formData, setFormData] = useState({
    cost_price: 50,
    selling_price: 80,
    shipping_cost: 1200,
    duty_percentage: 5,
    quantity: 1000
  });
  
  const [result, setResult] = useState(null);

  const handleCalculate = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/ai/profit', formData);
      setResult(res.data);
    } catch (err) {
      alert("Calculation failed");
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: parseFloat(e.target.value) });
  };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-8">
      <h1 className="text-5xl md:text-6xl font-black mb-8 flex items-center gap-4 text-black uppercase tracking-tight">
        <Calculator className="text-black w-12 h-12" strokeWidth={3} /> Profit Calculator
      </h1>

      <div className="bg-pink-300 p-8 border-4 border-black shadow-neo mb-12">
        <form onSubmit={handleCalculate} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-lg font-black text-black mb-2 uppercase tracking-wide">Unit Cost Price ($)</label>
            <input type="number" name="cost_price" value={formData.cost_price} onChange={handleChange} className="w-full bg-white border-4 border-black font-bold text-black text-lg p-3 focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" />
          </div>
          <div>
            <label className="block text-lg font-black text-black mb-2 uppercase tracking-wide">Unit Selling Price ($)</label>
            <input type="number" name="selling_price" value={formData.selling_price} onChange={handleChange} className="w-full bg-white border-4 border-black font-bold text-black text-lg p-3 focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" />
          </div>
          <div>
            <label className="block text-lg font-black text-black mb-2 uppercase tracking-wide">Shipping Cost ($)</label>
            <input type="number" name="shipping_cost" value={formData.shipping_cost} onChange={handleChange} className="w-full bg-white border-4 border-black font-bold text-black text-lg p-3 focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" />
          </div>
          <div>
            <label className="block text-lg font-black text-black mb-2 uppercase tracking-wide">Import Duty (%)</label>
            <input type="number" name="duty_percentage" value={formData.duty_percentage} onChange={handleChange} className="w-full bg-white border-4 border-black font-bold text-black text-lg p-3 focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" />
          </div>
          <div className="md:col-span-2 border-t-4 border-black pt-6">
            <label className="block text-xl font-black text-black mb-2 uppercase tracking-wide">Total Quantity</label>
            <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} className="w-full bg-yellow-200 border-4 border-black font-black text-black text-2xl p-4 focus:outline-none focus:bg-yellow-100 focus:shadow-neo transition-all" />
          </div>
          <button type="submit" className="md:col-span-2 bg-blue-400 hover:bg-blue-300 text-black font-black uppercase text-2xl tracking-wider py-5 border-4 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover transition-all mt-4">
            Calculate Net Margin
          </button>
        </form>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 border-4 border-black shadow-neo flex flex-col items-center justify-center text-center">
            <DollarSign className="w-10 h-10 text-black mb-2" strokeWidth={3} />
            <p className="text-sm font-black text-black uppercase mb-1">Total Costs</p>
            <p className="text-3xl font-black text-black">${result.total_cost.toLocaleString()}</p>
          </div>
          <div className="bg-green-400 p-6 border-4 border-black shadow-neo flex flex-col items-center justify-center text-center">
            <DollarSign className="w-10 h-10 text-black mb-2" strokeWidth={3} />
            <p className="text-sm font-black text-black uppercase mb-1">Net Profit</p>
            <p className="text-4xl font-black text-black">${result.net_profit.toLocaleString()}</p>
          </div>
          <div className="bg-cyan-400 p-6 border-4 border-black shadow-neo flex flex-col items-center justify-center text-center">
            <Percent className="w-10 h-10 text-black mb-2" strokeWidth={3} />
            <p className="text-sm font-black text-black uppercase mb-1">Profit Margin</p>
            <p className="text-4xl font-black text-black">{result.profit_margin_percent}%</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfitCalculator;
