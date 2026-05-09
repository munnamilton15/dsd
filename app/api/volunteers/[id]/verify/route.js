import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';

const schema = z.object({ isVerified: z.boolean() });

export async function PATCH(request, { params }) {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const user = await User.findOneAndUpdate({ _id: params.id, role: 'volunteer' }, { isVerified: parsed.data.isVerified }, { new: true }).select('-password');
  if (!user) return Response.json({ error: 'Volunteer not found' }, { status: 404 });
  return Response.json({ user });
}
