import dbConnect from '@/lib/mongodb';
import { requireSession } from '@/lib/auth';
import User from '@/models/User';

export async function DELETE(_request, { params }) {
  const auth = await requireSession(['user', 'admin']);
  if (auth.error) return auth.error;
  await dbConnect();
  const user = await User.findByIdAndUpdate(auth.session.user.id, { $pull: { emergencyContacts: { _id: params.id } } }, { new: true }).select('-password');
  return Response.json({ contacts: user.emergencyContacts });
}
