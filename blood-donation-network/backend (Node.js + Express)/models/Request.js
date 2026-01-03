const mongoose = require('mongoose');

const requestSchema = new mongoose.Schema({
  patientName: String,
  bloodGroup: {
    type: String,
    required: true
  },
  requiredUnits: {
    type: Number,
    default: 1
  },
  urgency: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  hospital: {
    name: String,
    address: String,
    phone: String
  },
  location: {
    district: String,
    upazila: String
  },
  contactPerson: {
    name: String,
    phone: String,
    relationship: String
  },
  status: {
    type: String,
    enum: ['pending', 'fulfilled', 'expired', 'cancelled'],
    default: 'pending'
  },
  matchedDonors: [{
    donorId: mongoose.Schema.Types.ObjectId,
    status: String,
    contactedAt: Date
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  expiresAt: {
    type: Date,
    default: () => new Date(+new Date() + 24*60*60*1000) // 24 hours
  }
});

module.exports = mongoose.model('Request', requestSchema);