import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchRequirements, createRequirement, deleteRequirement, updateRequirement } from '../services/api';

const ManageRequirements = () => {
  const [requirements, setRequirements] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    crop: '',
    quantity: '',
    unit: 'quintals',
    price: '',
    image: null,
    imagePreview: null,
  });

  const [showForm, setShowForm] = useState(false);
  const { user } = useAuth();

  // Load requirements on component mount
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({
          ...prev,
          image: file,
          imagePreview: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddRequirement = async (e) => {
    e.preventDefault();

    if (!formData.crop || !formData.quantity || !formData.price) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const currentUser = user || 'Distributor';
      const newRequirement = {
        crop: formData.crop,
        quantity: Number.parseInt(formData.quantity, 10),
        unit: formData.unit,
        price: Number.parseInt(formData.price, 10),
        status: 'Active',
        distributor: currentUser,
      };

      const createdReq = await createRequirement(newRequirement);
      setRequirements((prev) => [...prev, createdReq]);
      setFormData({
        crop: '',
        quantity: '',
        unit: 'quintals',
        price: '',
        image: null,
        imagePreview: null,
      });
      setShowForm(false);
      alert('Crop requirement added successfully!');
    } catch (err) {
      console.error('Error creating requirement:', err);
      alert('Failed to create requirement. Please try again.');
    }
  };

  const handleDeleteRequirement = async (id) => {
    if (globalThis.confirm('Are you sure you want to delete this requirement?')) {
      try {
        await deleteRequirement(id);
        setRequirements((prev) => prev.filter((req) => req._id !== id));
        alert('Requirement deleted successfully!');
      } catch (err) {
        console.error('Error deleting requirement:', err);
        alert('Failed to delete requirement. Please try again.');
      }
    }
  };

  const toggleStatus = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    try {
      await updateRequirement(id, { status: newStatus });
      setRequirements((prev) =>
        prev.map((req) =>
          req._id === id ? { ...req, status: newStatus } : req
        )
      );
    } catch (err) {
      console.error('Error updating requirement:', err);
      alert('Failed to update requirement. Please try again.');
    }
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <h2 className="text-2xl font-bold text-gray-800">📋 Manage Requirements</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary"
        >
          {showForm ? '✕ Cancel' : '+ Add New Requirement'}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="card p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Add New Crop Requirement</h3>
          <form onSubmit={handleAddRequirement}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="crop-name" className="block text-gray-700 font-semibold mb-2">Crop Name</label>
                <input
                  id="crop-name"
                  type="text"
                  name="crop"
                  value={formData.crop}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., Wheat, Rice"
                />
              </div>

              <div>
                <label htmlFor="quantity" className="block text-gray-700 font-semibold mb-2">Quantity</label>
                <input
                  id="quantity"
                  type="number"
                  name="quantity"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., 500"
                />
              </div>

              <div>
                <label htmlFor="unit" className="block text-gray-700 font-semibold mb-2">Unit</label>
                <select
                  id="unit"
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="quintals">Quintals</option>
                  <option value="kg">Kilograms</option>
                  <option value="tons">Tons</option>
                </select>
              </div>

              <div>
                <label htmlFor="price" className="block text-gray-700 font-semibold mb-2">Price (₹)</label>
                <input
                  id="price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder="e.g., 2200"
                />
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="image-upload" className="block text-gray-700 font-semibold mb-2">Upload Image</label>
              <input
                id="image-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block w-full text-sm text-gray-500
                  file:mr-4 file:py-2 file:px-4 file:rounded-lg
                  file:border-0 file:text-sm file:font-semibold
                  file:bg-agricultural-100 file:text-agricultural-700
                  hover:file:bg-agricultural-200"
              />
              {formData.imagePreview && (
                <div className="mt-4">
                  <p className="text-gray-700 font-semibold mb-2">Preview:</p>
                  <img
                    src={formData.imagePreview}
                    alt="Preview"
                    className="w-full max-w-xs h-40 object-cover rounded-lg"
                  />
                </div>
              )}
            </div>

            <button type="submit" className="btn-primary mt-6 w-full">
              Add Requirement
            </button>
          </form>
        </div>
      )}

      {/* Requirements List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {requirements.map((req) => (
          <div key={req._id} className="card overflow-hidden">
            <div className="h-40 bg-gray-300 overflow-hidden">
              <img
                src={'https://via.placeholder.com/400x300'}
                alt={req.crop}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="text-xl font-bold text-gray-800 mb-2">{req.crop}</h3>
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <p>
                  <span className="font-semibold">Quantity:</span> {req.quantity} {req.unit}
                </p>
                <p className="text-green-600 font-bold">
                  <span className="text-gray-600">Price: </span>₹{req.price}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={() => toggleStatus(req._id, req.status)}
                  className={`py-2 px-3 rounded-lg font-semibold text-sm transition-colors ${
                    req.status === 'Active'
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {req.status === 'Active' ? '✓ Active' : '○ Inactive'}
                </button>

                <button
                  onClick={() => handleDeleteRequirement(req._id)}
                  className="py-2 px-3 bg-red-100 text-red-700 hover:bg-red-200 rounded-lg font-semibold text-sm transition-colors"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {requirements.length === 0 && !showForm && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-600">No requirements yet. Add your first one!</p>
        </div>
      )}
    </div>
  );
};

export default ManageRequirements;
