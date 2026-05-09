'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

export default function LoginPage() {
  const router = useRouter(); const [loading, setLoading] = useState(false);
  async function submit(e) { e.preventDefault(); setLoading(true); const data = Object.fromEntries(new FormData(e.currentTarget)); const res = await signIn('credentials', { ...data, redirect: false }); setLoading(false); if (res?.error) return toast.error('Invalid credentials or banned account'); toast.success('Welcome back'); router.push('/dashboard'); router.refresh(); }
  return <main className="flex min-h-[calc(100vh-64px)] items-center justify-center px-4 py-10"><Card className="w-full max-w-md"><CardHeader><CardTitle>Login to bSafe</CardTitle></CardHeader><CardContent><form onSubmit={submit} className="space-y-4"><Input name="email" type="email" placeholder="Email" required /><Input name="password" type="password" placeholder="Password" minLength={6} required /><Button className="w-full" disabled={loading}>{loading ? 'Checking...' : 'Login'}</Button></form></CardContent></Card></main>;
}
