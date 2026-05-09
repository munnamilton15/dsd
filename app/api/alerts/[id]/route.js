import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import Alert from '@/models/Alert';
import VolunteerProfile from '@/models/VolunteerProfile';

const patchSchema = z.object({
  status: z.enum(['active', 'assigned', 'resolved', 'cancelled']).optional(),
  responderId: z.string().optional(),
  notes: z.string().optional(),
  statusLabel: z.string().optional()
});

export async function PATCH(request, { params }) {
  const auth = await requireSession(['user', 'volunteer', 'admin']);
  if (auth.error) return auth.error;
  const parsed = patchSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const alert = await Alert.findById(params.id);
  if (!alert) return Response.json({ error: 'Alert not found' }, { status: 404 });
  const isOwner = alert.userId.toString() === auth.session.user.id;
  if (auth.session.user.role !== 'admin' && !isOwner && auth.session.user.role !== 'volunteer') {
    return Response.json({ error: 'Forbidden' }, { status: 403 });
  }
  if (parsed.data.status) alert.status = parsed.data.status;
  if (parsed.data.notes !== undefined) alert.notes = parsed.data.notes;
  if (auth.session.user.role === 'volunteer' && parsed.data.status === 'assigned') alert.responderId = auth.session.user.id;
  if (parsed.data.responderId && auth.session.user.role === 'admin') alert.responderId = parsed.data.responderId;
  if (['resolved', 'cancelled'].includes(alert.status)) alert.resolvedAt = new Date();
  if (parsed.data.statusLabel) alert.statusUpdates.push({ label: parsed.data.statusLabel, by: auth.session.user.id });
  await alert.save();
  if (alert.responderId) {
    const volunteerUpdate = { $addToSet: { assignedAlerts: alert._id } };
    if (alert.status === 'resolved') volunteerUpdate.$inc = { totalAssistances: 1 };
    await VolunteerProfile.updateOne({ userId: alert.responderId }, volunteerUpdate);
  }
  const populated = await Alert.findById(alert._id).populate('userId', 'name phone').populate('responderId', 'name phone');
  return Response.json({ alert: populated });
}
