'use client';
import { Button } from '@/components/ui/button';
export default function DashboardError({ error, reset }) { return <div className="p-6"><div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-6"><h2 className="font-heading text-2xl font-bold">Dashboard could not load</h2><p className="mt-2 text-zinc-300">{error.message}</p><Button className="mt-4" onClick={reset}>Try again</Button></div></div>; }
