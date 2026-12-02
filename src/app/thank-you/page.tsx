import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta } from '@/lib/seo';
import s from './page.module.scss';

export const metadata: Metadata = { ...pageMeta('Thank You | DSU Online', 'Your enquiry has been received.', '/thank-you'), robots: { index: false, follow: false } };

export default function ThankYou() {
  return (
    <section className={s.wrap}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.student} src="/images/why/why-student.webp" alt="" width={1125} height={900} />
      <div className={s.card}>
        <svg viewBox="0 0 120 90" fill="none" stroke="#1D5BD8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 22h72a4 4 0 0 1 4 4v50a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4z" />
          <path d="M8 26l38 28 30-22M8 78l26-24M84 78L58 54" />
          <path d="M44 66h18M70 66h6" />
          <circle cx="90" cy="24" r="17" fill="#1D5BD8" stroke="none" />
          <path d="M84 16l16 8-16 8 3-8z" fill="#fff" stroke="none" />
        </svg>
        <h1>Thank You!</h1>
        <p>for your enquiry. Someone from our team will be in touch with you shortly.</p>
        <Link prefetch={false} href="/" className={s.btn}>
          Back to home
        </Link>
      </div>
    </section>
  );
}
