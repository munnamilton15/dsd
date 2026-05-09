import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import VolunteerProfile from '@/models/VolunteerProfile';

const schema = z.object({ isAvailable: z.boolean(), currentLocation: z.object({ lat: z.number(), lng: z.number() }).optional() });

export async function PATCH(request) {
  const auth = await requireSession(['volunteer', 'admin']);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const profile = await VolunteerProfile.findOneAndUpdate(
    { userId: auth.session.user.id },
    { $set: parsed.data },
    { new: true, upsert: true }
  );
  return Response.json({ profile });
}
