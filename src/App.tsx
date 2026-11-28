/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { Suspense, lazy, useEffect, useState } from 'react';
import { LandingPage } from './components/LandingPage';

const CheckoutPage = lazy(() =>
  import('./components/CheckoutPage').then((mod) => ({ default: mod.CheckoutPage }))
);

function isCheckoutLocation(): boolean {
  return window.location.hash === '#checkout' || window.location.pathname === '/checkout';
}

export default function App() {
  const [view, setView] = useState<'landing' | 'checkout'>(() =>
    isCheckoutLocation() ? 'checkout' : 'landing'
  );
  const [checkoutCoupon, setCheckoutCoupon] = useState<string | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setView(isCheckoutLocation() ? 'checkout' : 'landing');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleOpenCheckout = (coupon: string | null = null) => {
    setCheckoutCoupon(coupon);
    setView('checkout');
    window.history.pushState({ view: 'checkout' }, '', '#checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToLanding = () => {
    setView('landing');
    const targetUrl = window.location.pathname === '/checkout' ? '/' : '#';
    window.history.pushState({ view: 'landing' }, '', targetUrl);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (view === 'checkout') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#F0F2F5]" />}>
        <CheckoutPage
          initialCoupon={checkoutCoupon}
          onBackToLanding={handleBackToLanding}
        />
      </Suspense>
    );
  }

  return <LandingPage onOpenCheckout={handleOpenCheckout} />;
}
