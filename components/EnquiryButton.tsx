'use client';

import { useState } from 'react';
import EnquiryModal from './EnquiryModal';

interface Props {
  productId?: number;
  productName?: string;
  className?: string;
  children: React.ReactNode;
}

export default function EnquiryButton({ productId, productName, className, children }: Props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      <EnquiryModal
        isOpen={open}
        onClose={() => setOpen(false)}
        productId={productId}
        productName={productName}
      />
    </>
  );
}
