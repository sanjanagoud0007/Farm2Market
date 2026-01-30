// Initialization script for MongoDB docker entrypoint
// This runs once when the DB container initializes.
(function() {
  const db = db.getSiblingDB('agroconnect');

  db.createCollection('crops');
  db.createCollection('requirements');

  db.crops.insertMany([
    { name: 'Wheat', price: 2200, distributor: 'Green Valley Traders', location: 'Punjab', image: '' },
    { name: 'Rice', price: 1800, distributor: 'Basant Distributors', location: 'Uttar Pradesh', image: '' },
    { name: 'Maize', price: 900, distributor: 'Harvest Hub', location: 'Maharashtra', image: '' }
  ]);

  db.requirements.insertMany([
    { crop: 'Wheat', quantity: 1000, unit: 'kg', price: 2100, status: 'Active' },
    { crop: 'Rice', quantity: 500, unit: 'kg', price: 1700, status: 'Active' }
  ]);

  print('MongoDB init script executed: seeded crops and requirements.');
})();
