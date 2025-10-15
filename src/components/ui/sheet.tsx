'use client';

import * as SheetPrimitive from '@radix-ui/react-dialog';
import { cn } from '@/src/lib/utils';
import { X } from 'lucide-react';

type SheetContentProps = SheetPrimitive.DialogContentProps & {
  side?: 'left' | 'right' | 'top' | 'bottom';
};

export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;

const sideClasses: Record<string, string> = {
  left: 'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-left data-[state=closed]:slide-out-to-left left-0 top-0 h-full w-3/4 sm:max-w-sm',
  right:
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-right data-[state=closed]:slide-out-to-right right-0 top-0 h-full w-3/4 sm:max-w-sm',
  top: 'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-top data-[state=closed]:slide-out-to-top top-0 left-0 w-full rounded-b-2xl',
  bottom:
    'data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:slide-in-from-bottom data-[state=closed]:slide-out-to-bottom bottom-0 left-0 w-full rounded-t-2xl',
};

export function SheetContent({ className, children, side = 'right', ...props }: SheetContentProps) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out" />
      <SheetPrimitive.Content
        className={cn(
          'fixed z-50 overflow-y-auto rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl transition dark:border-neutral-800 dark:bg-neutral-950',
          sideClasses[side],
          className,
        )}
        {...props}
      >
        <SheetPrimitive.Close className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition hover:border-brand hover:text-brand dark:border-neutral-800 dark:text-neutral-300">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}
