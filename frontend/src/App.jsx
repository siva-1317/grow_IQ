import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CropPlans from './pages/CropPlans';
import NewCropPlan from './pages/NewCropPlan';
import CropCountCalculator from './pages/CropCountCalculator';
import CropPlanDetail from './pages/CropPlanDetail';
import DiseaseDetection from './pages/DiseaseDetection';
import MarketPrices from './pages/MarketPrices';
import Profile from './pages/Profile';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="min-h-screen flex items-center justify-center text-green-600">Loading Application...</div>;
  return user ? children : <Navigate to="/login" replace />;
};

function AppRoutes() {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-green-600">Initializing...</div>;

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
          <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register />} />
          
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/crop-plans" element={<PrivateRoute><CropPlans /></PrivateRoute>} />
          <Route path="/crop-plans/new" element={<PrivateRoute><NewCropPlan /></PrivateRoute>} />
          <Route path="/crop-plans/:id" element={<PrivateRoute><CropPlanDetail /></PrivateRoute>} />
          <Route path="/crop-plans/:id/calculator" element={<PrivateRoute><CropCountCalculator /></PrivateRoute>} />
          <Route path="/disease-detection" element={<PrivateRoute><DiseaseDetection /></PrivateRoute>} />
          <Route path="/market" element={<PrivateRoute><MarketPrices /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          
          <Route path="/" element={<Navigate to={user ? "/dashboard" : "/login"} replace />} />
        </Routes>
      </div>
    </Router>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}

export default App;
