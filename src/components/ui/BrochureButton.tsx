'use client';

import type { ReactNode } from 'react';
import { useEnquiry } from '@/components/layout/EnquiryProvider';
import { ArrowLink } from './ArrowLink';

/** "Download Brochure": opens the lead form for that programme first (the brochure is released after it). */
export function BrochureButton({ code, children }: { code?: string; children: ReactNode }) {
  const { openBrochure } = useEnquiry();
  return (
    <ArrowLink variant="outline" onClick={() => openBrochure(code)}>
      {children}
    </ArrowLink>
  );
}
