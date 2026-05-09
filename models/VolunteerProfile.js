import mongoose from 'mongoose';

const VolunteerProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true, index: true },
  currentLocation: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 }
  },
  isAvailable: { type: Boolean, default: false, index: true },
  assignedAlerts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Alert' }],
  rating: { type: Number, default: 5 },
  totalAssistances: { type: Number, default: 0 }
});

export default mongoose.models.VolunteerProfile || mongoose.model('VolunteerProfile', VolunteerProfileSchema);
