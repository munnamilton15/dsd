'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function RegisterPage() {
  const router = useRouter(); const [role, setRole] = useState('user'); const [loading, setLoading] = useState(false);
  async function submit(e) { e.preventDefault(); setLoading(true); const data = { ...Object.fromEntries(new FormData(e.currentTarget)), role }; const res = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); setLoading(false); if (!res.ok) return toast.error('Registration failed'); toast.success(role === 'volunteer' ? 'Registered. Admin verification is pending.' : 'Registered successfully'); router.push('/auth/login'); }
  return <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10"><Card className="w-full max-w-lg"><CardHeader><CardTitle>Create your bSafe account</CardTitle></CardHeader><CardContent><form onSubmit={submit} className="space-y-4"><Input name="name" placeholder="Full name" required /><Input name="email" type="email" placeholder="Email" required /><Input name="phone" placeholder="Phone number" required /><Input name="password" type="password" placeholder="Password" minLength={6} required /><div className="grid grid-cols-2 gap-2"><Button type="button" variant={role === 'user' ? 'default' : 'secondary'} onClick={() => setRole('user')}>Safety user</Button><Button type="button" variant={role === 'volunteer' ? 'teal' : 'secondary'} onClick={() => setRole('volunteer')}>Volunteer</Button></div><Button className="w-full" disabled={loading}>{loading ? 'Creating...' : 'Register'}</Button><p className="text-center text-sm text-zinc-400">Already registered? <Link className="text-red-300" href="/auth/login">Login</Link></p></form></CardContent></Card></main>;
}
