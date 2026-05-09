'use client';
import { Siren } from 'lucide-react';

export default function SOSButton({ active, loading, onTrigger }) {
  return (
    <button onClick={onTrigger} disabled={loading || active} className="sos-glow mx-auto flex min-h-[140px] min-w-[140px] flex-col items-center justify-center rounded-full bg-red-500 p-8 text-white transition hover:scale-105 hover:bg-red-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-80 sm:min-h-[180px] sm:min-w-[180px]">
      <Siren className={active ? 'mb-2 h-12 w-12 animate-pulse' : 'mb-2 h-12 w-12'} />
      <span className="font-heading text-4xl font-extrabold">SOS</span>
      <span className="text-sm font-semibold">{active ? 'Help is on the way' : loading ? 'Sending...' : 'Tap for help'}</span>
    </button>
  );
}
