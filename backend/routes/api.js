const express = require('express');
const router = express.Router();
const Crop = require('../models/Crop');
const Requirement = require('../models/Requirement');

// GET /api/crops
router.get('/crops', async (req, res) => {
  try {
    const crops = await Crop.find().limit(50).lean();
    res.json(crops);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/requirements
router.get('/requirements', async (req, res) => {
  try {
    const reqs = await Requirement.find().limit(100).lean();
    res.json(reqs);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/requirements (create)
router.post('/requirements', async (req, res) => {
  try {
    const data = req.body;
    const newReq = await Requirement.create(data);
    res.status(201).json(newReq);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// PUT /api/requirements/:id (update)
router.put('/requirements/:id', async (req, res) => {
  try {
    const updated = await Requirement.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: 'Requirement not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: 'Invalid data' });
  }
});

// DELETE /api/requirements/:id (delete)
router.delete('/requirements/:id', async (req, res) => {
  try {
    const deleted = await Requirement.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Requirement not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
