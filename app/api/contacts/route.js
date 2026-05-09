import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';

const schema = z.object({ name: z.string().min(2), phone: z.string().min(7), relationship: z.string().min(2) });

export async function POST(request) {
  const auth = await requireSession(['user', 'admin']);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const user = await User.findByIdAndUpdate(auth.session.user.id, { $push: { emergencyContacts: parsed.data } }, { new: true }).select('-password');
  return Response.json({ contacts: user.emergencyContacts });
}
