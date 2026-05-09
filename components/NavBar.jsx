'use client';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NavBar() {
  const { data } = useSession();
  const role = data?.user?.role;
  const home = role === 'admin' ? '/admin' : role === 'volunteer' ? '/volunteer' : '/dashboard';
  return (
    <nav className="sticky top-0 z-40 border-b border-zinc-800 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link href={data?.user ? home : '/'} className="flex items-center gap-2 font-heading text-2xl font-bold"><ShieldCheck className="text-red-500" /> bSafe</Link>
        <div className="flex items-center gap-2 text-sm">
          {data?.user ? <><span className="hidden text-zinc-400 sm:inline">{data.user.name} · {role}</span><Button variant="secondary" size="sm" onClick={() => signOut({ callbackUrl: '/' })}>Logout</Button></> : <><Link href="/auth/login" className="text-zinc-300 hover:text-white">Login</Link><Button asChild size="sm"><Link href="/auth/register">Register</Link></Button></>}
        </div>
      </div>
    </nav>
  );
}
