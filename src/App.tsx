import type { ReactNode } from 'react';
import MarketingCards from './MarketingCards';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
  const widgets: Record<string, ReactNode> = {
    '/marketingfooterCard': <MarketingCards />,
  };

  return widgets[path] ?? <MarketingCards />;
}
