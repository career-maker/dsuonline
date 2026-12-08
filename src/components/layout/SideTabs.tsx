'use client';

import Image from 'next/image';
import { site } from '@/data/site';
import { PhoneIcon, WhatsAppIcon } from '@/components/ui/icons';
import { useEnquiry } from './EnquiryProvider';
import s from './SideTabs.module.scss';

export function SideTabs() {
  const { open } = useEnquiry();
  return (
    <aside className={s.tabs} aria-label="Quick actions" data-sidetabs>
      <button type="button" className={`${s.tab} ${s.enquire}`} onClick={() => open()}>
        <span>Enquire Now</span>
      </button>
      <a href={site.apply} className={`${s.tab} ${s.apply}`} target="_blank" rel="noopener noreferrer">
        <span>Apply Now</span>
      </a>
      <a href={`tel:${site.phone}`} className={`${s.ico} ${s.call}`} aria-label="Call us">
        <Image src="/icons/side-call.png" alt="" width={50} height={50} className={s.callImg} />
        <PhoneIcon className={s.callSvg} aria-hidden="true" />
        <span className={s.callTxt}>Call us</span>
      </a>
      <a href={`https://wa.me/${site.phone.replace(/\D/g, '')}`} className={`${s.ico} ${s.wa}`} aria-label="Chat with us on WhatsApp" target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon className={s.waIcon} />
      </a>
    </aside>
  );
}
