import { StrictMode, Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import AgencyApp from './AgencyApp.tsx';
import './index.css';

const AdminApp = lazy(() => import('./admin/AdminApp.tsx'));

function RootRouter() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePop = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#05070D] text-[#9AA6C2] flex items-center justify-center text-sm font-sans">
            Loading workspace...
          </div>
        }
      >
        <AdminApp />
      </Suspense>
    );
  }

  return <AgencyApp />;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RootRouter />
  </StrictMode>,
);
