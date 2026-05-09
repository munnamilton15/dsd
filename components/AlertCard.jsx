'use client';
import { formatDistanceToNow } from 'date-fns';
import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { anonymizeId } from '@/lib/utils';

export default function AlertCard({ alert, distanceKm, onAccept, onDecline }) {
  return <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4"><div className="flex items-start justify-between gap-3"><div><p className="font-heading text-lg font-bold">User #{anonymizeId(alert.userId?._id || alert.userId)}</p><p className="flex items-center gap-1 text-sm text-zinc-300"><MapPin className="h-4 w-4 text-red-400" />{distanceKm ? `${distanceKm.toFixed(1)} km away` : `${alert.location.lat.toFixed(3)}, ${alert.location.lng.toFixed(3)}`}</p><p className="text-xs text-zinc-500">{formatDistanceToNow(new Date(alert.triggeredAt), { addSuffix: true })}</p></div><span className="rounded-full bg-red-500 px-2 py-1 text-xs font-bold uppercase">{alert.status}</span></div><div className="mt-4 flex gap-2"><Button onClick={() => onAccept?.(alert)} size="sm">Accept</Button><Button onClick={() => onDecline?.(alert)} variant="secondary" size="sm">Decline</Button></div></div>;
}
