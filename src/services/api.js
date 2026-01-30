// API Service Layer - Centralized backend communication
const API_BASE_URL = 'http://localhost:4000/api';

// Fetch all crops
export const fetchCrops = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/crops`);
    if (!response.ok) throw new Error('Failed to fetch crops');
    return await response.json();
  } catch (error) {
    console.error('Error fetching crops:', error);
    return [];
  }
};

// Fetch all requirements
export const fetchRequirements = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements`);
    if (!response.ok) throw new Error('Failed to fetch requirements');
    return await response.json();
  } catch (error) {
    console.error('Error fetching requirements:', error);
    return [];
  }
};

// Create a new requirement
export const createRequirement = async (data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to create requirement');
    return await response.json();
  } catch (error) {
    console.error('Error creating requirement:', error);
    throw error;
  }
};

// Delete a requirement
export const deleteRequirement = async (id) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements/${id}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Failed to delete requirement');
    return await response.json();
  } catch (error) {
    console.error('Error deleting requirement:', error);
    throw error;
  }
};

// Update a requirement
export const updateRequirement = async (id, data) => {
  try {
    const response = await fetch(`${API_BASE_URL}/requirements/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to update requirement');
    return await response.json();
  } catch (error) {
    console.error('Error updating requirement:', error);
    throw error;
  }
};

// Fetch combined market listings (crops + distributor requirements)
export const fetchMarketListings = async () => {
  try {
    const [cropsRes, reqsRes] = await Promise.all([
      fetch(`${API_BASE_URL}/crops`),
      fetch(`${API_BASE_URL}/requirements`),
    ]);

    if (!cropsRes.ok) throw new Error('Failed to fetch crops');
    if (!reqsRes.ok) throw new Error('Failed to fetch requirements');

    const crops = await cropsRes.json();
    const reqs = await reqsRes.json();

    // Map requirements into crop-like listings so farmers can search both
    const reqListings = reqs.map((r) => ({
      _id: r._id,
      name: r.crop,
      price: r.price || 0,
      distributor: r.distributor || 'Distributor',
      location: r.location || '',
      image: r.image || 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&h=300&fit=crop',
      source: 'requirement',
    }));

    const cropListings = crops.map((c) => ({ ...c, source: 'crop' }));

    // Combine and sort by createdAt desc
    const combined = [...cropListings, ...reqListings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return combined;
  } catch (error) {
    console.error('Error fetching market listings:', error);
    return [];
  }
};
