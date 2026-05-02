import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import SellerDashboard from './pages/SellerDashboard';
import Navbar from './components/Navbar';
import NegotiationRoom from './pages/NegotiationRoom';
import ProfitCalculator from './pages/ProfitCalculator';
import LogisticsSimulator from './pages/LogisticsSimulator';
import History from './pages/History';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="text-2xl font-black text-black uppercase tracking-widest p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/landing" />;
  return children;
};

const AppContent = () => {
  const { user } = useContext(AuthContext);

  const HomeComponent = user?.role === 'seller' ? SellerDashboard : Dashboard;

  return (
    <Router>
      <div className="min-h-screen bg-[#fefae0] text-black flex flex-col font-sans">
        {user && <Navbar />}
        <div className="flex-grow">
          <Routes>
            <Route path="/landing" element={user ? <Navigate to="/" /> : <Landing />} />
            <Route path="/login" element={user ? <Navigate to="/" /> : <Login />} />
            <Route path="/register" element={user ? <Navigate to="/" /> : <Register />} />
            
            <Route path="/" element={
              user ? <HomeComponent /> : <Navigate to="/landing" />
            } />

            {/* Sellers can still browse the marketplace */}
            <Route path="/marketplace" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/negotiation/:id" element={
              <ProtectedRoute>
                <NegotiationRoom />
              </ProtectedRoute>
            } />
            <Route path="/tools/profit" element={
              <ProtectedRoute>
                <ProfitCalculator />
              </ProtectedRoute>
            } />
            <Route path="/tools/logistics" element={
              <ProtectedRoute>
                <LogisticsSimulator />
              </ProtectedRoute>
            } />
            <Route path="/history" element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
