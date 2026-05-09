import mongoose from 'mongoose';

const LocationSchema = new mongoose.Schema(
  {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String, default: 'Live browser location' }
  },
  { _id: false }
);

const StatusUpdateSchema = new mongoose.Schema(
  {
    label: { type: String, required: true },
    at: { type: Date, default: Date.now },
    by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { _id: false }
);

const AlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  location: { type: LocationSchema, required: true },
  status: { type: String, enum: ['active', 'assigned', 'resolved', 'cancelled'], default: 'active', index: true },
  responderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null, index: true },
  triggeredAt: { type: Date, default: Date.now, index: true },
  resolvedAt: { type: Date, default: null },
  notes: { type: String, default: '' },
  statusUpdates: { type: [StatusUpdateSchema], default: [] }
});

export default mongoose.models.Alert || mongoose.model('Alert', AlertSchema);
