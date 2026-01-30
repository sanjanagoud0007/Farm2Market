import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchMarketListings } from '../services/api';
import Navbar from '../components/Navbar';
import CropCard from '../components/CropCard';

const FarmerDashboard = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCrop, setFilterCrop] = useState('');
  const [filterPrice, setFilterPrice] = useState('');

  useEffect(() => {
    const loadCrops = async () => {
      try {
        const data = await fetchMarketListings();
        setCrops(data || []);
      } catch (err) {
        console.error('Error loading crops:', err);
      } finally {
        setLoading(false);
      }
    };
    loadCrops();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/farmer/login');
  };

  const filteredCrops = crops.filter((crop) => {
    const matchCrop = crop.name.toLowerCase().includes(filterCrop.toLowerCase());
    const matchPrice =
      filterPrice === '' ||
      (filterPrice === 'low' && crop.price < 2000) ||
      (filterPrice === 'medium' && crop.price >= 2000 && crop.price <= 2500) ||
      (filterPrice === 'high' && crop.price > 2500);
    return matchCrop && matchPrice;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLogout={handleLogout} />

      <div className="container-app py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Welcome, {user}! 👋</h2>
          <p className="text-gray-600">Browse available crops and market prices</p>
        </div>

        {/* Filters */}
        <div className="card p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">🔍 Filters</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="search-crop" className="block text-gray-700 font-semibold mb-2">Search Crop</label>
              <input
                id="search-crop"
                type="text"
                placeholder="e.g., Wheat, Rice..."
                value={filterCrop}
                onChange={(e) => setFilterCrop(e.target.value)}
                className="input-field"
              />
            </div>
            <div>
              <label htmlFor="price-range" className="block text-gray-700 font-semibold mb-2">Price Range</label>
              <select
                id="price-range"
                value={filterPrice}
                onChange={(e) => setFilterPrice(e.target.value)}
                className="input-field"
              >
                <option value="">All Prices</option>
                <option value="low">Low (Below ₹2000)</option>
                <option value="medium">Medium (₹2000 - ₹2500)</option>
                <option value="high">High (Above ₹2500)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Crops Grid */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">
            📦 Market Offerings ({filteredCrops.length})
          </h3>
          {filteredCrops.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCrops.map((crop) => (
                <CropCard
                  key={crop._id || crop.id}
                  crop={crop.name}
                  price={crop.price || 0}
                  distributor={crop.distributor || 'Unknown'}
                  location={crop.location || ''}
                  image={crop.image}
                  source={crop.source}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No crops found matching your filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
