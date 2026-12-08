import type { Metadata } from 'next';
import { Hero } from '@/components/hero';
import { business, paymentPortal } from '@/lib/site-data';

export const metadata: Metadata = {
  title: 'Payment Portal',
  description: 'Payment instructions for Oregon Water Services, Inc.',
  alternates: { canonical: '/payment-portal' },
};

export default function PaymentPortalPage() {
  return (
    <main>
      <Hero title="Payment Portal" subtitle={paymentPortal.title} imageUrl={business.heroImage} primaryCta={{ href: business.phoneHref, label: `Call ${business.phoneDisplay}` }} />
    </main>
  );
}
