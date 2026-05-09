import mongoose from 'mongoose';

const EmergencyContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    relationship: { type: String, required: true, trim: true }
  },
  { _id: true }
);

const SafetyProfileSchema = new mongoose.Schema(
  {
    bloodGroup: { type: String, trim: true, default: '' },
    medicalNotes: { type: String, trim: true, default: '' },
    homeAddress: { type: String, trim: true, default: '' }
  },
  { _id: false }
);

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, index: true },
  password: { type: String, required: true, select: false },
  phone: { type: String, required: true, trim: true },
  profilePhoto: { type: String, default: '' },
  role: { type: String, enum: ['user', 'volunteer', 'admin'], default: 'user', index: true },
  isVerified: { type: Boolean, default: false },
  isBanned: { type: Boolean, default: false },
  emergencyContacts: { type: [EmergencyContactSchema], default: [] },
  safetyProfile: { type: SafetyProfileSchema, default: () => ({}) },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
