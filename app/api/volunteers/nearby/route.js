import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import VolunteerProfile from '@/models/VolunteerProfile';
import { haversineDistanceKm } from '@/lib/utils';

const querySchema = z.object({ lat: z.coerce.number(), lng: z.coerce.number(), radius: z.coerce.number().default(15) });

export async function GET(request) {
  const auth = await requireSession(['user', 'admin']);
  if (auth.error) return auth.error;
  const parsed = querySchema.safeParse(Object.fromEntries(new URL(request.url).searchParams));
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const center = { lat: parsed.data.lat, lng: parsed.data.lng };
  const profiles = await VolunteerProfile.find({ isAvailable: true }).populate({ path: 'userId', match: { isVerified: true, isBanned: false }, select: 'name phone' });
  const volunteers = profiles
    .filter((p) => p.userId)
    .map((p) => ({ profile: p, distanceKm: haversineDistanceKm(center, p.currentLocation) }))
    .filter((v) => v.distanceKm <= parsed.data.radius)
    .sort((a, b) => a.distanceKm - b.distanceKm);
  return Response.json({ volunteers });
}
