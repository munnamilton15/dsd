import bcrypt from 'bcryptjs';
import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import VolunteerProfile from '@/models/VolunteerProfile';

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  phone: z.string().min(7),
  role: z.enum(['user', 'volunteer'])
});

export async function POST(request) {
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const exists = await User.exists({ email: parsed.data.email.toLowerCase() });
  if (exists) return Response.json({ error: 'Email already registered' }, { status: 409 });
  const password = await bcrypt.hash(parsed.data.password, 12);
  const user = await User.create({ ...parsed.data, email: parsed.data.email.toLowerCase(), password, isVerified: parsed.data.role === 'user' });
  if (user.role === 'volunteer') await VolunteerProfile.create({ userId: user._id });
  return Response.json({ ok: true, user: { id: user._id, name: user.name, role: user.role } }, { status: 201 });
}
