import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import s from '../status.module.scss';

export const metadata: Metadata = { ...pageMeta('Thank You | DSU Online', 'Your enquiry has been received.', '/thank-you'), robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <section className={s.status}>
      <p className={s.code}>Enquiry received</p>
      <h1>Thank you!</h1>
      <p>Your enquiry has been submitted. Our admissions team will get in touch with you shortly.</p>
      <Link prefetch={false} href="/" className={s.btn}>
        Back to home
      </Link>
    </section>
  );
}
