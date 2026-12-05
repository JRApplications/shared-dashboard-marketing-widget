import type { ReactNode } from 'react';
import MarketingCards from './MarketingCards';
import WidgetLoadError from './WidgetLoadError';
import SupportButton from './SupportButton';

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '').toLowerCase();
  const widgets: Record<string, ReactNode> = {
    '/marketingfootercard': <MarketingCards />,
    '/supportbutton': <SupportButton />
  };

  return widgets[path] ?? <WidgetLoadError />;
}
