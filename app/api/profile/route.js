import { z } from 'zod';
import { v2 as cloudinary } from 'cloudinary';
import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';
import VolunteerProfile from '@/models/VolunteerProfile';

const schema = z.object({
  name: z.string().min(2).optional(),
  phone: z.string().min(7).optional(),
  profilePhoto: z.string().optional(),
  safetyProfile: z.object({ bloodGroup: z.string().optional(), medicalNotes: z.string().optional(), homeAddress: z.string().optional() }).optional()
});

export async function GET() {
  const auth = await requireSession(['user', 'volunteer', 'admin']);
  if (auth.error) return auth.error;
  await dbConnect();
  const user = await User.findById(auth.session.user.id).select('-password');
  const volunteerProfile = auth.session.user.role === 'volunteer' ? await VolunteerProfile.findOne({ userId: auth.session.user.id }) : null;
  return Response.json({ user, volunteerProfile });
}

export async function PATCH(request) {
  const auth = await requireSession(['user', 'volunteer', 'admin']);
  if (auth.error) return auth.error;
  const parsed = schema.safeParse(await request.json());
  if (!parsed.success) return Response.json({ error: parsed.error.flatten() }, { status: 400 });
  await dbConnect();
  let updates = parsed.data;
  if (updates.profilePhoto?.startsWith('data:image')) {
    cloudinary.config({ cloud_name: process.env.CLOUDINARY_CLOUD_NAME, api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET });
    const upload = await cloudinary.uploader.upload(updates.profilePhoto, { folder: 'bsafe/profiles' });
    updates = { ...updates, profilePhoto: upload.secure_url };
  }
  const user = await User.findByIdAndUpdate(auth.session.user.id, updates, { new: true }).select('-password');
  return Response.json({ user });
}
