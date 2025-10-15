'use client';

import * as CommandPrimitive from 'cmdk';
import { ComponentPropsWithoutRef, ElementRef, forwardRef } from 'react';
import { cn } from '@/src/lib/utils';

export const Command = forwardRef<ElementRef<typeof CommandPrimitive.Command>, ComponentPropsWithoutRef<typeof CommandPrimitive.Command>>(
  ({ className, ...props }, ref) => (
    <CommandPrimitive.Command ref={ref} className={cn('flex h-full w-full flex-col rounded-2xl bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50', className)} {...props} />
  ),
);
Command.displayName = CommandPrimitive.Command.displayName;

export const CommandInput = CommandPrimitive.CommandInput;
export const CommandList = CommandPrimitive.CommandList;
export const CommandEmpty = CommandPrimitive.CommandEmpty;
export const CommandGroup = CommandPrimitive.CommandGroup;
export const CommandItem = CommandPrimitive.CommandItem;
