import { describe, expect, it } from 'vitest';
import { cn, formatCurrency, normalizeSpecKey } from '@/src/lib/utils';

describe('utils', () => {
  it('merges class names', () => {
    expect(cn('px-4', null, 'text-sm', { hidden: false })).toBe('px-4 text-sm');
  });

  it('formats currency for INR', () => {
    expect(formatCurrency(150000)).toContain('₹');
  });

  it('normalizes spec keys', () => {
    expect(normalizeSpecKey('DaisyChain')).toBe('Daisy Chain');
  });
});
