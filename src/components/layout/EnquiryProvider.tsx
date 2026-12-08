'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { brochureWidget } from '@/data/brochures';
import { programs } from '@/data/programs';
import { EnquiryModal } from './EnquiryModal';

const EnquiryContext = createContext<{ open: (programCode?: string | unknown) => void; openBrochure: (programCode?: string) => void } | null>(null);

export function useEnquiry() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used inside <EnquiryProvider>');
  return ctx;
}

const AUTO_DELAY_MS = 30000;
const SEEN_KEY = 'dsu-enquiry-seen';

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>(undefined);
  const [brochure, setBrochure] = useState<string | null>(null); // programme code while the brochure lead form is open
  const openRef = useRef(false);

  useEffect(() => {
    openRef.current = isOpen;
  }, [isOpen]);

  const open = useCallback((programCode?: string | unknown) => {
    setSelectedProgram(typeof programCode === 'string' ? programCode : undefined);
    setOpen(true);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* storage blocked: the popup may reappear on the next page load, which is acceptable */
    }
  }, []);

  // brochure buttons: the lead form comes first (client's NoPaperForms widget per programme)
  const openBrochure = useCallback((programCode?: string) => {
    setBrochure(programCode ?? 'mba');
    setOpen(true);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* ignore */
    }
  }, []);

  // Auto-open once per browser session, 5 s after the page has finished loading.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SEEN_KEY)) return;
    } catch {
      /* ignore */
    }
    let timer: ReturnType<typeof setTimeout>;
    const arm = () => {
      timer = setTimeout(() => {
        // never stack on top of another dialog (hero popups, the manual enquiry button ...)
        if (openRef.current || document.querySelector('[role="dialog"][aria-modal="true"]')) return;
        open();
      }, AUTO_DELAY_MS);
    };
    if (document.readyState === 'complete') arm();
    else window.addEventListener('load', arm, { once: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('load', arm);
    };
  }, [open]);

  return (
    <EnquiryContext.Provider value={{ open, openBrochure }}>
      {children}
      {isOpen && (
        <EnquiryModal
          initialProgramme={selectedProgram}
          widgetId={brochure ? brochureWidget[brochure] : undefined}
          heading={brochure ? 'Download Brochure' : undefined}
          blurb={brochure ? `Share your details and we will send you the ${programs.find((p) => p.code === brochure)?.name ?? ''} programme brochure.` : undefined}
          onClose={() => {
            setOpen(false);
            setSelectedProgram(undefined);
            setBrochure(null);
          }}
        />
      )}
    </EnquiryContext.Provider>
  );
}
