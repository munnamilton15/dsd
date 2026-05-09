import { cloneElement, isValidElement } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva('inline-flex items-center justify-center rounded-xl text-sm font-semibold transition focus-ring disabled:pointer-events-none disabled:opacity-50', {
  variants: {
    variant: {
      default: 'bg-red-500 text-white hover:bg-red-400',
      secondary: 'bg-zinc-800 text-zinc-100 hover:bg-zinc-700',
      outline: 'border border-zinc-700 bg-transparent hover:bg-zinc-800',
      teal: 'bg-teal-500 text-slate-950 hover:bg-teal-400',
      ghost: 'hover:bg-zinc-800'
    },
    size: { default: 'h-11 px-5', sm: 'h-9 px-3', lg: 'h-12 px-8' }
  },
  defaultVariants: { variant: 'default', size: 'default' }
});

export function Button({ className, variant, size, asChild = false, children, ...props }) {
  const mergedClassName = cn(buttonVariants({ variant, size, className }));
  if (asChild && isValidElement(children)) {
    return cloneElement(children, { ...props, className: cn(mergedClassName, children.props.className) });
  }
  return <button className={mergedClassName} {...props}>{children}</button>;
}
