const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error('MONGODB_URI is required');

const EmergencyContactSchema = new mongoose.Schema({ name: String, phone: String, relationship: String }, { _id: true });
const UserSchema = new mongoose.Schema({ name: String, email: String, password: { type: String, select: false }, phone: String, profilePhoto: { type: String, default: '' }, role: { type: String, enum: ['user','volunteer','admin'] }, isVerified: Boolean, isBanned: { type: Boolean, default: false }, emergencyContacts: [EmergencyContactSchema], safetyProfile: { bloodGroup: String, medicalNotes: String, homeAddress: String }, createdAt: { type: Date, default: Date.now } });
const AlertSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, location: { lat: Number, lng: Number, address: String }, status: { type: String, enum: ['active','assigned','resolved','cancelled'] }, responderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }, triggeredAt: Date, resolvedAt: Date, notes: String, statusUpdates: [{ label: String, at: Date, by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } }] });
const SafeZoneSchema = new mongoose.Schema({ name: String, description: String, location: { lat: Number, lng: Number, radius: Number }, addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, createdAt: { type: Date, default: Date.now } });
const VolunteerProfileSchema = new mongoose.Schema({ userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, currentLocation: { lat: Number, lng: Number }, isAvailable: Boolean, assignedAlerts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Alert' }], rating: Number, totalAssistances: Number });

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Alert = mongoose.models.Alert || mongoose.model('Alert', AlertSchema);
const SafeZone = mongoose.models.SafeZone || mongoose.model('SafeZone', SafeZoneSchema);
const VolunteerProfile = mongoose.models.VolunteerProfile || mongoose.model('VolunteerProfile', VolunteerProfileSchema);

async function run() {
  await mongoose.connect(MONGODB_URI);
  await Promise.all([User.deleteMany({}), Alert.deleteMany({}), SafeZone.deleteMany({}), VolunteerProfile.deleteMany({})]);
  const password = await bcrypt.hash('Password123!', 12);
  const admin = await User.create({ name: 'Asha Admin', email: 'admin@bsafe.local', password, phone: '+15550000001', role: 'admin', isVerified: true, safetyProfile: {} });
  const volunteers = await User.insertMany([1,2,3].map((n) => ({ name: `Verified Volunteer ${n}`, email: `volunteer${n}@bsafe.local`, password, phone: `+1555000001${n}`, role: 'volunteer', isVerified: true, safetyProfile: {} })));
  const users = await User.insertMany([1,2,3,4,5].map((n) => ({ name: `Sample User ${n}`, email: `user${n}@bsafe.local`, password, phone: `+1555000010${n}`, role: 'user', isVerified: true, emergencyContacts: [{ name: `Trusted Contact ${n}`, phone: `+1555999000${n}`, relationship: 'Family' }], safetyProfile: { bloodGroup: ['A+','B+','O+','AB+','O-'][n-1], medicalNotes: 'No critical allergies recorded', homeAddress: `${n} Safety Street` } })));
  await VolunteerProfile.insertMany(volunteers.map((v, i) => ({ userId: v._id, currentLocation: { lat: 28.6139 + i * 0.01, lng: 77.209 + i * 0.01 }, isAvailable: i !== 2, assignedAlerts: [], rating: 4.8, totalAssistances: 10 + i })));
  await SafeZone.insertMany([
    { name: 'Central Police Help Desk', description: '24/7 police assistance point', location: { lat: 28.615, lng: 77.21, radius: 350 }, addedBy: admin._id },
    { name: 'City Hospital Emergency', description: 'Emergency ward and ambulance support', location: { lat: 28.61, lng: 77.22, radius: 300 }, addedBy: admin._id },
    { name: 'Metro Safe Point', description: 'Well-lit transit area with security', location: { lat: 28.607, lng: 77.205, radius: 250 }, addedBy: admin._id }
  ]);
  const alerts = await Alert.insertMany(users.map((u, i) => ({ userId: u._id, location: { lat: 28.6139 + i * 0.006, lng: 77.209 - i * 0.005, address: 'Seeded location' }, status: 'resolved', responderId: volunteers[i % volunteers.length]._id, triggeredAt: new Date(Date.now() - (i + 1) * 86400000), resolvedAt: new Date(Date.now() - (i + 1) * 86400000 + 18 * 60000), notes: 'Seeded past incident resolved safely', statusUpdates: [{ label: 'Resolved', at: new Date(), by: volunteers[i % volunteers.length]._id }] })));
  await Promise.all(alerts.map((a) => VolunteerProfile.updateOne({ userId: a.responderId }, { $addToSet: { assignedAlerts: a._id } })));
  console.log('Seed complete. Login with admin@bsafe.local / Password123!, volunteer1@bsafe.local, or user1@bsafe.local');
  await mongoose.disconnect();
}
run().catch(async (error) => { console.error(error); await mongoose.disconnect(); process.exit(1); });
