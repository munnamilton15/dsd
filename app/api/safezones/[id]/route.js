import { z } from 'zod';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import SafeZone from '@/models/SafeZone';

const schema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().min(3).optional(),
  location: z.object({ lat: z.number(), lng: z.number(), radius: z.number().min(10) }).optional()
});

export async function PATCH(request, { params }) {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  const safeZone = await SafeZone.findByIdAndUpdate(params.id, parsed.data, { new: true });
  return Response.json({ safeZone });
}

export async function DELETE(_request, { params }) {
  const auth = await requireSession(['admin']);
  if (auth.error) return auth.error;
  await dbConnect();
  await SafeZone.findByIdAndDelete(params.id);
  return Response.json({ ok: true });
}
