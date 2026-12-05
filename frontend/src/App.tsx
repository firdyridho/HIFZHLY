import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AppRoutes from './routes';
import { initNativeAppShell } from './lib/capacitorBridge';
import AppUpdateBanner from './components/common/AppUpdateBanner';
import CleanSplashScreen from './components/common/CleanSplashScreen';
import ActiveAlarmBanner from './components/common/ActiveAlarmBanner';
import { startAlarmMonitor } from './lib/alarmService';
import { initGlobalLenis, destroyGlobalLenis, lenisScrollTo } from './lib/lenis';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const timer = setTimeout(() => {
        lenisScrollTo(hash, { offset: -72 });
      }, 120);
      return () => clearTimeout(timer);
    }
    lenisScrollTo(0, { immediate: true });
    const refreshId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(refreshId);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  useEffect(() => {
    // Initialize Capacitor Native App Shell (Status Bar, Splash Screen)
    initNativeAppShell();

    // Start background alarm monitor for active sessions
    startAlarmMonitor();

    // Initialize unified global Lenis + GSAP ScrollTrigger engine
    initGlobalLenis();

    // Global Auth Navigation Guard: Mencegah back-navigation ke dashboard setelah logout
    const checkAuthOnNavigation = () => {
      const path = window.location.pathname;
      const isProtected =
        path.startsWith('/app') ||
        path.startsWith('/admin') ||
        ['/murojaah', '/mushaf', '/tajwid', '/mutabaah'].includes(path);

      const token = localStorage.getItem('hifzhly_auth_token') || localStorage.getItem('token');
      if (isProtected && !token) {
        window.location.replace('/login');
      }
    };

    window.addEventListener('popstate', checkAuthOnNavigation);
    window.addEventListener('pageshow', checkAuthOnNavigation);

    return () => {
      destroyGlobalLenis();
      window.removeEventListener('popstate', checkAuthOnNavigation);
      window.removeEventListener('pageshow', checkAuthOnNavigation);
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollManager />
      <CleanSplashScreen />
      <AppRoutes />
      <ActiveAlarmBanner />
      <AppUpdateBanner />
    </BrowserRouter>
  );
}
