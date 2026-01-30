import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import DistributorSidebar from '../components/DistributorSidebar';
import RequirementsOverview from './RequirementsOverview';
import ManageRequirements from './ManageRequirements';

const DistributorDashboard = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const handleLogout = () => {
    logout();
    navigate('/distributor/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLogout={handleLogout} />

      <div className="flex flex-col md:flex-row gap-0">
        <DistributorSidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex-1 p-4 md:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Welcome, {user}!</h1>
            <p className="text-gray-600">Manage your crop requirements and offerings</p>
          </div>

          {activeTab === 'overview' && <RequirementsOverview />}
          {activeTab === 'manage' && <ManageRequirements />}
        </div>
      </div>
    </div>
  );
};

export default DistributorDashboard;
