import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { pageFor, SITE_URL } from './lib/pages';
import Home from './pages/Home';

const TermsAndConditions = lazy(() => import('./pages/TermsAndConditions'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const DailyVideoUploader = lazy(() => import('./pages/DailyVideoUploader'));
const DailyVideoUploaderPrivacy = lazy(() => import('./pages/DailyVideoUploaderPrivacy'));
const Tickets = lazy(() => import('./pages/Tickets'));
const PageNotFound = lazy(() => import('./lib/PageNotFound'));

function RouteEffects() {
  const { key, pathname, hash } = useLocation();
  const navigation = useNavigationType();

  useEffect(() => {
    const page = pageFor(pathname);
    document.title = page.title;
    // Browsers share the canonical URL, so it has to follow in-app navigation.
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + (pathname.replace(/\/+$/, '') || '/'));
  }, [pathname]);

  useEffect(() => {
    // First loads and back/forward keep the position the browser already restored.
    if (navigation === 'POP') return;
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }
    let id = hash.slice(1);
    try {
      id = decodeURIComponent(id);
    } catch {
      // Keep the raw value when it is not valid percent-encoding.
    }
    document.getElementById(id)?.scrollIntoView();
  }, [key, pathname, hash, navigation]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/support" element={<Navigate to="/#support" replace />} />
          <Route path="/pledgeproof/terms" element={<TermsAndConditions />} />
          <Route path="/pledgeproof/privacy" element={<PrivacyPolicy />} />
          <Route path="/daily-video-uploader" element={<DailyVideoUploader />} />
          <Route path="/daily-video-uploader/privacy" element={<DailyVideoUploaderPrivacy />} />
          <Route path="/tickets" element={<Tickets />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
