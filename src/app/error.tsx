'use client';

import { useEffect } from 'react';
import s from './status.module.scss';

const CHUNK_ERR = /ChunkLoadError|Loading chunk|Failed to load chunk|dynamically imported module|Importing a module script failed/i;

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error('[app-error]', error?.message, error?.digest ?? '');
    // Stale page after a deploy: its JS chunk hashes no longer exist. One hard reload fetches the new build.
    if (CHUNK_ERR.test(`${error?.name} ${error?.message}`) && !sessionStorage.getItem('chunk-reloaded')) {
      sessionStorage.setItem('chunk-reloaded', '1');
      location.reload();
    }
  }, [error]);

  return (
    <section className={s.status}>
      <p className={s.code}>Oops</p>
      <h1>Something went wrong</h1>
      <p>Please try again. If the problem continues, contact our helpdesk.</p>
      <button type="button" className={s.btn} onClick={reset}>
        Try again
      </button>
      {/* Support reference: lets a user screenshot the cause. Prod React messages are generic, nothing sensitive. */}
      <p style={{ marginTop: 24, fontSize: 11, opacity: 0.55, maxWidth: 480, wordBreak: 'break-word' }}>
        Ref: {String(error?.message || 'unknown').slice(0, 160)} {error?.digest ? `(${error.digest})` : ''} · {typeof location !== 'undefined' ? location.pathname : ''}
      </p>
    </section>
  );
}
