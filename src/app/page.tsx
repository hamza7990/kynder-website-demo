'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/**
 * Root entry. The old middleware redirected `/` → `/en` (or `/ar` by
 * Accept-Language). A static export has no middleware, so this is a client-side
 * redirect to the English home. The `<noscript>` meta-refresh keeps it working
 * without JS. Locale defaults to English; visitors can switch in the header.
 */
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function RootRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/en');
  }, [router]);

  return (
    <>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-head-element */}
        <meta httpEquiv="refresh" content={`0; url=${BASE_PATH}/en/`} />
      </noscript>
      <div style={{ minHeight: '60vh' }} aria-hidden />
    </>
  );
}
