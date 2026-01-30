import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import FarmerRegister from './pages/FarmerRegister';
import FarmerLogin from './pages/FarmerLogin';
import FarmerDashboard from './pages/FarmerDashboard';
import DistributorRegister from './pages/DistributorRegister';
import DistributorLogin from './pages/DistributorLogin';
import DistributorDashboard from './pages/DistributorDashboard';

function App() {
  return (
    <Router>
      <AuthProvider>
        <Routes>
          {/* Landing */}
          <Route path="/" element={<Landing />} />

          {/* Farmer Routes */}
          <Route path="/farmer/register" element={<FarmerRegister />} />
          <Route path="/farmer/login" element={<FarmerLogin />} />
          <Route
            path="/farmer/dashboard"
            element={
              <ProtectedRoute requiredRole="farmer">
                <FarmerDashboard />
              </ProtectedRoute>
            }
          />

          {/* Distributor Routes */}
          <Route path="/distributor/register" element={<DistributorRegister />} />
          <Route path="/distributor/login" element={<DistributorLogin />} />
          <Route
            path="/distributor/dashboard"
            element={
              <ProtectedRoute requiredRole="distributor">
                <DistributorDashboard />
              </ProtectedRoute>
            }
          />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}

export default App;
