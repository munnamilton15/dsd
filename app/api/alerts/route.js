import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import Alert from '@/models/Alert';

const createSchema = z.object({
  location: z.object({ lat: z.number(), lng: z.number(), address: z.string().optional() }),
  notes: z.string().optional()
});

export async function POST(request) {
  const auth = await requireSession(['user', 'admin']);
  if (auth.error) return auth.error;
  const parsed = createSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const alert = await Alert.create({ userId: auth.session.user.id, ...parsed.data });
  const populated = await Alert.findById(alert._id).populate('userId', 'name phone emergencyContacts');
  return Response.json({ alert: populated }, { status: 201 });
}

export async function GET(request) {
  const auth = await requireSession(['user', 'volunteer', 'admin']);
  if (auth.error) return auth.error;
  await dbConnect();
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const query = {};
  if (status) query.status = status;
  if (auth.session.user.role === 'user') query.userId = auth.session.user.id;
  if (auth.session.user.role === 'volunteer') query.$or = [{ responderId: auth.session.user.id }, { status: 'active' }];
  const alerts = await Alert.find(query).sort({ triggeredAt: -1 }).limit(100).populate('userId', 'name phone').populate('responderId', 'name phone');
  return Response.json({ alerts });
}
