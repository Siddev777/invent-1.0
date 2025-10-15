import { Product } from 'contentlayer/generated';
import { normalizeSpecKey } from '@/src/lib/utils';

type SpecTableProps = {
  product: Product;
};

export function SpecTable({ product }: SpecTableProps) {
  return (
    <table className="w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white text-sm shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      <tbody>
        {Object.entries(product.specs).map(([key, value]) => (
          <tr key={key} className="border-b border-neutral-200/60 last:border-none dark:border-neutral-800/60">
            <th className="w-1/3 bg-neutral-50 px-4 py-3 text-left font-medium uppercase tracking-wide text-neutral-600 dark:bg-neutral-900 dark:text-neutral-300">
              {normalizeSpecKey(key)}
            </th>
            <td className="px-4 py-3 text-neutral-700 dark:text-neutral-200">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
