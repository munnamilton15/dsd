import { cn } from '@/lib/utils';
export function Input({ className, ...props }) { return <input className={cn('h-11 w-full rounded-xl border border-zinc-700 bg-slate-950 px-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus-ring', className)} {...props} />; }
