import { cn } from '@/lib/utils';

export function Card({ className, ...props }) { return <div className={cn('rounded-2xl border border-zinc-800 bg-zinc-900/80 shadow-xl shadow-black/20', className)} {...props} />; }
export function CardHeader({ className, ...props }) { return <div className={cn('p-5 pb-2', className)} {...props} />; }
export function CardTitle({ className, ...props }) { return <h3 className={cn('font-heading text-xl font-bold', className)} {...props} />; }
export function CardContent({ className, ...props }) { return <div className={cn('p-5', className)} {...props} />; }
