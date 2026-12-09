'use client';

import dynamic from 'next/dynamic';

const ScrollMacBook = dynamic(() => import('@/components/ScrollMacBook'), {
  ssr: false,
});

export default function MacBookShowcaseLoader() {
  return <ScrollMacBook />;
}
