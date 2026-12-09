'use client';

import dynamic from 'next/dynamic';

const MacBookShowcase = dynamic(() => import('@/components/MacBookShowcase'), {
  ssr: false,
});

export default function MacBookShowcaseLoader() {
  return <MacBookShowcase />;
}
