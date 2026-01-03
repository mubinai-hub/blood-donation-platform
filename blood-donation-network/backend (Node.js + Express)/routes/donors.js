const express = require('express');
const router = express.Router();
const Donor = require('../models/Donor');

// Register new donor
router.post('/register', async (req, res) => {
  try {
    const donor = new Donor(req.body);
    await donor.save();
    res.status(201).json(donor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Search donors
router.get('/search', async (req, res) => {
  try {
    const { bloodGroup, district, upazila } = req.query;
    let query = { isAvailable: true };

    if (bloodGroup) query.bloodGroup = bloodGroup;
    if (district) query['location.district'] = district;
    if (upazila) query['location.upazila'] = upazila;

    // Check donation eligibility (3 months gap)
    query.$or = [
      { lastDonation: { $exists: false } },
      { lastDonation: { $lt: new Date(Date.now() - 90*24*60*60*1000) } }
    ];

    const donors = await Donor.find(query).limit(50);
    res.json(donors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get donor by ID
router.get('/:id', async (req, res) => {
  try {
    const donor = await Donor.findById(req.params.id);
    if (!donor) return res.status(404).json({ error: 'Donor not found' });
    res.json(donor);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update donor status
router.put('/:id', async (req, res) => {
  try {
    const donor = await Donor.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(donor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;