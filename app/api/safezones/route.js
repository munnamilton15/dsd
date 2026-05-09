import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import SafeZone from '@/models/SafeZone';

const schema = z.object({
  name: z.string().min(2),
  description: z.string().min(3),
  location: z.object({ lat: z.number(), lng: z.number(), radius: z.number().min(10) })
});

export async function GET() {
  await dbConnect();
  const safeZones = await SafeZone.find({}).sort({ createdAt: -1 }).populate('addedBy', 'name');
  return Response.json({ safeZones });
}

export async function POST(request) {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const safeZone = await SafeZone.create({ ...parsed.data, addedBy: auth.session.user.id });
  return Response.json({ safeZone }, { status: 201 });
}
