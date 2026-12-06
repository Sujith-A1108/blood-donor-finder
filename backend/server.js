const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Donor = require('./models/Donor');

const app = express();
app.use(cors());
app.use(express.json());

// 1. Connect to local MongoDB (or replace with your MongoDB Atlas URI)
mongoose
  .connect('mongodb://127.0.0.1:27017/blood_donor_db')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('DB Error:', err));

// 2. GET Route: Fetch all donors (with optional filters)
app.get('/api/donors', async (req, res) => {
  try {
    const { bloodGroup, city } = req.query;
    const filter = {};

    if (bloodGroup) filter.bloodGroup = bloodGroup;
    if (city) filter.city = new RegExp(city, 'i'); // Case-insensitive search

    const donors = await Donor.find(filter);
    res.json(donors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. POST Route: Register a new donor
app.post('/api/donors', async (req, res) => {
  try {
    const newDonor = new Donor(req.body);
    await newDonor.save();
    res.status(201).json(newDonor);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));