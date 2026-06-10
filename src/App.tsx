/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { ShopPage } from './components/ShopPage';
import { PlaceholderPage } from './components/PlaceholderPage';
import { JasaWebsitePage } from './components/JasaWebsitePage';
import { AdminPage } from './components/AdminPage';

function AppContent() {
  const { activeTab } = useApp();
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handleRouteChange = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handleRouteChange);
    return () => window.removeEventListener('popstate', handleRouteChange);
  }, []);

  if (pathname === '/admin' || pathname === '/admin/login') {
    return <AdminPage route={pathname} />;
  }

  // Route selector based on active tab state
  const renderTabContent = () => {
    switch (activeTab) {
      case 'Beranda':
        return <HomePage />;
      case 'Shop':
      case 'Produk Digital':
      case 'Source Code':
        return <ShopPage />;
      case 'Jasa Website':
        return <JasaWebsitePage />;
      default:
        return <PlaceholderPage title={activeTab} />;
    }
  };

  return <Layout>{renderTabContent()}</Layout>;
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

