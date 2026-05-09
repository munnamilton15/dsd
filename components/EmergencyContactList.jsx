'use client';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function EmergencyContactList({ contacts = [] }) {
  if (!contacts.length) return <p className="text-sm text-zinc-400">No emergency contacts yet. Add trusted contacts in your profile.</p>;
  return <div className="space-y-3">{contacts.map((contact) => <div key={contact._id || contact.phone} className="flex items-center justify-between rounded-xl bg-slate-950 p-3"><div><p className="font-semibold">{contact.name}</p><p className="text-xs text-zinc-400">{contact.relationship} · {contact.phone}</p></div><Button asChild variant="teal" size="sm"><a href={`tel:${contact.phone}`}><Phone className="mr-1 h-4 w-4" />Call</a></Button></div>)}</div>;
}
