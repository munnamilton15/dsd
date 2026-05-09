import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';
import VolunteerProfile from '@/models/VolunteerProfile';

const patchSchema = z.object({ id: z.string(), isBanned: z.boolean() });

export async function GET() {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  await dbConnect();
  const users = await User.find({}).sort({ createdAt: -1 }).select('-password');
  const volunteers = await VolunteerProfile.find({}).populate('userId', 'name email isVerified phone');
  return Response.json({ users, volunteers });
}

export async function PATCH(request) {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  const parsed = patchSchema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const user = await User.findByIdAndUpdate(parsed.data.id, { isBanned: parsed.data.isBanned }, { new: true }).select('-password');
  return Response.json({ user });
}
