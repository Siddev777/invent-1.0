'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Product } from 'contentlayer/generated';
import { Dialog, DialogContent } from '@/src/components/ui/dialog';

interface GalleryProps {
  product: Product;
}

export function Gallery({ product }: GalleryProps) {
  const [selected, setSelected] = useState(product.heroImage);
  const [open, setOpen] = useState(false);
  const images = [product.heroImage, ...product.gallery];

  return (
    <div className="space-y-4">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 shadow-soft dark:border-neutral-800 dark:bg-neutral-900">
        <Image
          src={selected}
          alt={product.name}
          fill
          className="cursor-zoom-in object-cover"
          onClick={() => setOpen(true)}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="grid grid-cols-4 gap-3">
        {images.map((image) => (
          <button
            key={image}
            onClick={() => setSelected(image)}
            className={`relative aspect-[4/3] overflow-hidden rounded-2xl border ${selected === image ? 'border-brand' : 'border-transparent'} bg-neutral-100 shadow-sm`}
          >
            <Image src={image} alt="" fill className="object-cover" sizes="25vw" />
          </button>
        ))}
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        {open && (
          <DialogContent className="max-w-4xl overflow-hidden bg-neutral-900 p-0">
            <div className="relative aspect-[16/9] w-full">
              <Image src={selected} alt={product.name} fill className="object-contain" sizes="75vw" />
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  );
}
