import { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import { Send, Bot, User, CheckCircle2 } from 'lucide-react';

const NegotiationRoom = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [inquiry, setInquiry] = useState(null);
  const [message, setMessage] = useState('');
  const [offeredPrice, setOfferedPrice] = useState('');
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  useEffect(() => {
    const fetchInquiry = async () => {
      try {
        const res = await api.get('/inquiries');
        const current = res.data.find(i => i.id === id);
        setInquiry(current);
      } catch (err) {
        console.error(err);
      }
    };
    fetchInquiry();
    
    // Mark as read if user is seller
    if (user && user.role === 'seller') {
      api.post(`/seller/mark-read/${id}`).catch(() => {});
    }
  }, [id, user]);

  const handleSend = async (e, action = 'counter') => {
    if (e) e.preventDefault();
    try {
      await api.post(`/negotiation/${id}`, {
        message: action === 'accept' ? "I accept this offer. Let's proceed with the order." : action === 'reject' ? "I cannot accept this offer at this time." : message,
        offered_price: offeredPrice ? parseFloat(offeredPrice) : null,
        action: action
      });
      setMessage('');
      setOfferedPrice('');
      // Refresh
      const res = await api.get('/inquiries');
      setInquiry(res.data.find(i => i.id === id));
    } catch (err) {
      alert("Failed to update negotiation");
    }
  };

  const getAiSuggestion = async () => {
    let priceToAnalyze = offeredPrice;
    
    // Fallback to last buyer offer if input is empty
    if (!priceToAnalyze) {
      const lastBuyerMsg = [...inquiry.messages].reverse().find(m => m.offered_price && m.sender_id !== user.id);
      if (lastBuyerMsg) {
        priceToAnalyze = lastBuyerMsg.offered_price;
      }
    }

    if (!priceToAnalyze) {
      alert("Please enter a price or wait for a buyer offer to analyze.");
      return;
    }

    setIsAnalyzing(true);
    setAiSuggestion(null);
    try {
      const res = await api.post('/ai/negotiate', {
        buyer_offer: parseFloat(priceToAnalyze),
        seller_price: inquiry.base_price || 100
      });
      
      console.log("AI Analysis Result:", res.data);
      
      setTimeout(() => {
        setAiSuggestion(res.data);
        setIsAnalyzing(false);
      }, 1000);
    } catch (err) {
      console.error("AI Analysis failed:", err);
      alert("AI Analysis service is temporarily unavailable.");
      setIsAnalyzing(false);
    }
  };

  if (!inquiry) return <div className="text-2xl font-black text-black uppercase tracking-widest p-8 text-center">Loading...</div>;

  return (
    <>
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8 h-[80vh] p-4 md:p-8">
      <div className="flex-grow flex flex-col bg-white border-4 border-black shadow-neo overflow-hidden">
        <div className="bg-pink-300 p-6 border-b-4 border-black flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-black text-black uppercase tracking-tight">Negotiation Room</h2>
            <p className="text-lg font-bold text-black">Inquiry #{id.slice(-6)} • Status: <span className="bg-white px-2 border-2 border-black inline-block ml-1 uppercase">{inquiry.status}</span></p>
          </div>
          {inquiry.status === 'accepted' && (
            <span className="flex items-center gap-2 text-black font-black bg-green-400 border-4 border-black px-4 py-2 uppercase shadow-neo-hover">
              <CheckCircle2 className="w-6 h-6" strokeWidth={3} /> Deal Closed
            </span>
          )}
        </div>
        
        <div className="flex-grow p-6 overflow-y-auto space-y-6 flex flex-col bg-yellow-50">
          {inquiry.messages.map((msg, idx) => {
            const isMe = msg.sender_id === user.id;
            return (
              <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-5 border-4 border-black shadow-[4px_4px_0px_rgba(0,0,0,1)] ${isMe ? 'bg-yellow-300' : 'bg-blue-300'}`}>
                  <p className="text-lg font-bold text-black">{msg.message}</p>
                  {msg.offered_price && (
                    <div className="mt-3 pt-3 border-t-4 border-black font-black text-xl text-black">
                      Offered Price: <span className="bg-white px-2 border-2 border-black">${msg.offered_price}</span>
                    </div>
                  )}
                  <div className="text-sm font-bold mt-2 text-right text-black uppercase">
                    {new Date(msg.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-6 bg-white border-t-4 border-black">
          {inquiry.status === 'negotiating' || inquiry.status === 'pending' ? (
            <div className="flex flex-col gap-4">
              {user.role === 'seller' && (
                <div className="flex gap-4 mb-2">
                  <button 
                    onClick={() => handleSend(null, 'accept')}
                    className="flex-grow bg-green-400 hover:bg-green-300 text-black font-black py-2 border-4 border-black shadow-neo hover:translate-x-[1px] hover:translate-y-[1px] uppercase tracking-wider"
                  >
                    Accept Deal
                  </button>
                  <button 
                    onClick={() => handleSend(null, 'reject')}
                    className="flex-grow bg-red-400 hover:bg-red-300 text-black font-black py-2 border-4 border-black shadow-neo hover:translate-x-[1px] hover:translate-y-[1px] uppercase tracking-wider"
                  >
                    Reject Deal
                  </button>
                </div>
              )}
              <form onSubmit={handleSend} className="flex gap-4">
                <input 
                  type="number"
                  placeholder="$ Price"
                  value={offeredPrice}
                  onChange={e => setOfferedPrice(e.target.value)}
                  className="w-32 bg-yellow-100 border-4 border-black font-bold text-black text-lg px-4 focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all"
                />
                <input 
                  type="text"
                  placeholder="Type your message..."
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="flex-grow bg-yellow-100 border-4 border-black font-bold text-black text-lg px-4 py-3 focus:outline-none focus:bg-yellow-200 focus:shadow-neo transition-all"
                  required
                />
                <button type="submit" className="bg-blue-400 hover:bg-blue-300 px-8 border-4 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover transition-all">
                  <Send className="w-8 h-8 text-black" strokeWidth={3} />
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-4 bg-gray-100 border-4 border-black border-dashed">
              <p className="text-xl font-black text-black uppercase tracking-widest">
                Negotiation {inquiry.status}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="w-full md:w-96 flex flex-col gap-6">
        {inquiry.status === 'accepted' && (
          <div className="bg-green-300 p-6 border-4 border-black shadow-neo">
            <h3 className="flex items-center gap-3 text-3xl text-black font-black mb-6 uppercase border-b-4 border-black pb-4 tracking-tight">
              <CheckCircle2 className="w-8 h-8 text-black" strokeWidth={3} /> Order Section
            </h3>
            <p className="text-lg font-bold text-black mb-6 leading-tight">Deal finalized! You can now place the formal order and generate documents.</p>
            
            <div className="space-y-4">
              {user.role === 'buyer' ? (
                <button 
                  onClick={() => setShowInvoice(true)}
                  className="w-full bg-black text-white font-black uppercase tracking-wider py-4 border-4 border-black hover:bg-gray-800 transition-all text-xl shadow-[4px_4px_0px_rgba(74,222,128,1)]"
                >
                  Place Final Order
                </button>
              ) : (
                <div className="w-full bg-white text-black font-black uppercase tracking-wider py-4 border-4 border-black text-center text-xl border-dashed">
                  Awaiting Buyer Order
                </div>
              )}
              <button 
                onClick={() => setShowInvoice(true)}
                className="w-full bg-white text-black font-black uppercase tracking-wider py-4 border-4 border-black hover:bg-gray-100 transition-all text-xl"
              >
                View Final Invoice
              </button>
            </div>

            <div className="mt-8 pt-6 border-t-4 border-black border-dotted">
              <p className="text-sm font-black uppercase text-gray-600 mb-2">Order Summary</p>
              <div className="bg-white border-2 border-black p-3 font-bold text-black">
                <div className="flex justify-between border-b-2 border-black pb-1 mb-1">
                  <span>Product:</span>
                  <span>{inquiry.product_name}</span>
                </div>
                <div className="flex justify-between border-b-2 border-black pb-1 mb-1">
                  <span>Quantity:</span>
                  <span>{inquiry.requested_quantity} units</span>
                </div>
                <div className="flex justify-between text-xl font-black pt-2">
                  <span>Total:</span>
                  <span>${(inquiry.messages.filter(m => m.offered_price).pop()?.offered_price || inquiry.base_price) * inquiry.requested_quantity}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="bg-cyan-300 p-6 border-4 border-black shadow-neo">
          <h3 className="flex items-center gap-3 text-3xl text-black font-black mb-6 uppercase border-b-4 border-black pb-4 tracking-tight">
            <Bot className="w-8 h-8 text-black" strokeWidth={3} /> AI Assistant
          </h3>
          <div className="bg-white border-2 border-black p-2 mb-4 font-black text-sm flex justify-between">
            <span className="uppercase text-gray-500">Market Base Price:</span>
            <span className="text-black">${inquiry.base_price || 'N/A'}</span>
          </div>

          <p className="text-lg font-bold text-black mb-6 leading-tight">Enter a counter-offer below or analyze the current market probability.</p>
          <button 
            onClick={getAiSuggestion}
            disabled={isAnalyzing}
            type="button"
            className={`w-full ${isAnalyzing ? 'bg-gray-400' : 'bg-pink-400 hover:bg-pink-300'} text-black font-black uppercase tracking-wider py-4 border-4 border-black shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-hover transition-all mb-6 text-xl`}
          >
            {isAnalyzing ? 'Analyzing Strategy...' : 'Analyze Offer'}
          </button>
          
          {aiSuggestion && (
            <div className="space-y-4 mt-6 pt-6 border-t-4 border-black text-lg">
              <div className="flex justify-between items-center bg-white border-2 border-black p-2 font-black">
                <span className="text-black uppercase">Win Prob:</span>
                <span className={`text-2xl ${aiSuggestion.win_probability > 70 ? 'text-green-600' : 'text-red-600'}`}>
                  {aiSuggestion.win_probability}%
                </span>
              </div>
              <div className="flex justify-between items-center bg-white border-2 border-black p-2 font-black">
                <span className="text-black uppercase">Suggested:</span>
                <span className="text-2xl text-black">${aiSuggestion.suggested_counter}</span>
              </div>
              <div className="p-4 bg-yellow-300 border-4 border-black text-black font-bold mt-4 shadow-neo-hover text-xl">
                "{aiSuggestion.message}"
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    
    {showInvoice && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white border-4 border-black shadow-[10px_10px_0px_rgba(0,0,0,1)] max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 relative">
          <button 
            onClick={() => setShowInvoice(false)}
            className="absolute top-4 right-4 bg-red-400 border-4 border-black p-2 font-black text-xl hover:translate-x-[2px] hover:translate-y-[2px]"
          >
            X
          </button>
          
          <div className="border-b-8 border-black pb-4 mb-8 flex justify-between items-end">
            <div>
              <h1 className="text-5xl font-black uppercase italic tracking-tighter">Invoice</h1>
              <p className="font-bold text-gray-600 uppercase">Pro-Forma Trade Document</p>
            </div>
            <div className="text-right font-black">
              <p>NO: GT-{id.slice(-6).toUpperCase()}</p>
              <p>DATE: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="border-4 border-black p-4 bg-yellow-50">
              <h4 className="font-black uppercase border-b-2 border-black mb-2">Exporter (Seller)</h4>
              <p className="font-bold text-xl">{inquiry.seller_company}</p>
              <p className="font-bold text-sm text-gray-600">{inquiry.seller_type}</p>
              <p className="mt-2 text-sm font-bold">Global Trade Hub District</p>
              <p className="text-sm font-bold">International Port Area</p>
            </div>
            <div className="border-4 border-black p-4 bg-blue-50">
              <h4 className="font-black uppercase border-b-2 border-black mb-2">Importer (Buyer)</h4>
              <p className="font-bold text-xl">{inquiry.buyer_name}</p>
              <p className="mt-2 text-sm font-bold">Main Street Terminal</p>
              <p className="text-sm font-bold">City Distribution Center</p>
            </div>
          </div>

          <table className="w-full border-4 border-black mb-8">
            <thead className="bg-black text-white font-black uppercase">
              <tr>
                <th className="border-2 border-black p-2 text-left">Description</th>
                <th className="border-2 border-black p-2 text-center">Qty</th>
                <th className="border-2 border-black p-2 text-right">Price</th>
                <th className="border-2 border-black p-2 text-right">Total</th>
              </tr>
            </thead>
            <tbody className="font-bold">
              <tr>
                <td className="border-2 border-black p-4">{inquiry.product_name}</td>
                <td className="border-2 border-black p-4 text-center">{inquiry.requested_quantity}</td>
                <td className="border-2 border-black p-4 text-right">${inquiry.messages.filter(m => m.offered_price).pop()?.offered_price || inquiry.base_price}</td>
                <td className="border-2 border-black p-4 text-right">${(inquiry.messages.filter(m => m.offered_price).pop()?.offered_price || inquiry.base_price) * inquiry.requested_quantity}</td>
              </tr>
              <tr className="bg-gray-100 italic">
                <td colSpan="3" className="border-2 border-black p-2 text-right font-black uppercase text-sm">Shipping & Handling (Est.)</td>
                <td className="border-2 border-black p-2 text-right font-black">$250.00</td>
              </tr>
            </tbody>
            <tfoot>
              <tr className="bg-green-300">
                <td colSpan="3" className="border-2 border-black p-4 text-right text-2xl font-black uppercase tracking-widest">Grand Total</td>
                <td className="border-2 border-black p-4 text-right text-2xl font-black">${((inquiry.messages.filter(m => m.offered_price).pop()?.offered_price || inquiry.base_price) * inquiry.requested_quantity) + 250}</td>
              </tr>
            </tfoot>
          </table>

          <div className="border-4 border-black p-4 bg-gray-50 mb-8">
            <h4 className="font-black uppercase mb-2">Terms & Conditions</h4>
            <ul className="text-xs font-bold space-y-1">
              <li>• Payment Terms: T/T Advanced</li>
              <li>• Incoterms: FOB (Free on Board)</li>
              <li>• Shipping Port: Global Gateway East</li>
              <li>• Validity: 30 Days from issue date</li>
            </ul>
          </div>

          <div className="flex justify-between items-center italic opacity-50 font-black uppercase text-xs">
            <span>Verified by GlobalTrade AI</span>
            <span>Digital Signature Attached</span>
          </div>

          <div className="mt-8 flex gap-4">
            <button 
              onClick={() => window.print()}
              className="flex-grow bg-black text-white font-black py-3 border-4 border-black hover:bg-gray-800"
            >
              PRINT DOCUMENT
            </button>
            <button 
              onClick={() => setShowInvoice(false)}
              className="bg-yellow-400 text-black font-black py-3 px-8 border-4 border-black hover:bg-yellow-300"
            >
              CLOSE
            </button>
          </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NegotiationRoom;
