import { useState, useEffect } from 'react';
import { fetchRequirements } from '../services/api';

const RequirementsOverview = () => {
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRequirements = async () => {
      try {
        const data = await fetchRequirements();
        setRequirements(data || []);
      } catch (err) {
        console.error('Error loading requirements:', err);
      } finally {
        setLoading(false);
      }
    };
    loadRequirements();
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">📊 Current Crop Requirements</h2>

      {/* Desktop Table View */}
      <div className="hidden md:block card overflow-hidden">
        <table className="w-full">
            <thead className="bg-green-700 text-white">
            <tr>
              <th className="px-6 py-4 text-left font-semibold">Crop Name</th>
              <th className="px-6 py-4 text-left font-semibold">Quantity</th>
              <th className="px-6 py-4 text-left font-semibold">Price</th>
              <th className="px-6 py-4 text-left font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {requirements.map((req) => (
              <tr key={req.id} className="border-b hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-gray-800">{req.crop}</td>
                <td className="px-6 py-4 text-gray-600">
                  {req.quantity} {req.unit}
                </td>
                <td className="px-6 py-4 text-green-600 font-bold">₹{req.price}</td>
                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      req.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {req.status === 'active' ? '✓ Active' : '○ Inactive'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {requirements.map((req) => (
          <div key={req.id} className="card p-4">
            <div className="mb-3">
              <img
                src={req.image}
                alt={req.crop}
                className="w-full h-32 object-cover rounded-lg"
              />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">{req.crop}</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-600">
                <span className="font-semibold">Quantity:</span> {req.quantity} {req.unit}
              </p>
              <p className="text-green-600 font-bold">
                <span className="text-gray-600">Price: </span>₹{req.price}
              </p>
              <p>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    req.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}
                >
                  {req.status === 'active' ? '✓ Active' : '○ Inactive'}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequirementsOverview;
