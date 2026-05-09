import Link from 'next/link';
import { Shield, Siren, Users, MapPinned } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  const features = [
    ['One-tap SOS', Siren, 'Send verified live-location alerts to nearby volunteers instantly.'],
    ['Safe zones', MapPinned, 'Find police stations, hospitals, campuses, and trusted public places.'],
    ['Community responders', Users, 'Verified volunteers receive and accept urgent incidents in real time.']
  ];
  return <main className="mx-auto max-w-7xl px-4 py-12"><section className="grid items-center gap-10 py-12 md:grid-cols-2"><div><div className="mb-4 inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-sm text-red-200"><Shield className="mr-2 h-4 w-4" />Women safety, faster response</div><h1 className="font-heading text-5xl font-extrabold tracking-tight sm:text-7xl">Emergency help, visible in seconds.</h1><p className="mt-5 text-lg text-zinc-300">bSafe combines panic-friendly SOS, live maps, emergency profiles, and volunteer dispatch for safer communities.</p><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg"><Link href="/auth/register">Create safety account</Link></Button><Button asChild variant="outline" size="lg"><Link href="/auth/login">Login and send SOS</Link></Button></div></div><div className="rounded-[2rem] border border-zinc-800 bg-gradient-to-br from-red-500/20 to-teal-500/10 p-8 shadow-2xl"><div className="mx-auto flex h-60 w-60 animate-pulse flex-col items-center justify-center rounded-full bg-red-500 text-white shadow-sos"><Siren className="h-16 w-16" /><span className="font-heading text-6xl font-black">SOS</span></div></div></section><section className="grid gap-4 md:grid-cols-3">{features.map(([title, Icon, body]) => <Card key={title}><CardContent><Icon className="mb-4 h-8 w-8 text-teal-400" /><h2 className="font-heading text-2xl font-bold">{title}</h2><p className="mt-2 text-zinc-400">{body}</p></CardContent></Card>)}</section></main>;
}
