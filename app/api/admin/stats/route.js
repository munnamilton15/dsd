import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';
import Alert from '@/models/Alert';
import VolunteerProfile from '@/models/VolunteerProfile';

export async function GET() {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  await dbConnect();
  const [totalUsers, activeAlerts, volunteersOnline, resolved] = await Promise.all([
    User.countDocuments(),
    Alert.countDocuments({ status: { $in: ['active', 'assigned'] } }),
    VolunteerProfile.countDocuments({ isAvailable: true }),
    Alert.find({ status: 'resolved', resolvedAt: { $ne: null } }, 'triggeredAt resolvedAt')
  ]);
  const avgMs = resolved.length ? resolved.reduce((sum, a) => sum + (a.resolvedAt - a.triggeredAt), 0) / resolved.length : 0;
  return Response.json({
    totalUsers,
    activeAlerts,
    volunteersOnline,
    avgResponseMinutes: Math.round(avgMs / 60000)
  });
}
