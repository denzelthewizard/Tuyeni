import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';

const Rides = lazy(() => import('./pages/Rides.jsx'));
const Operations = lazy(() => import('./pages/Operations.jsx'));
const Lens = lazy(() => import('./pages/Lens.jsx'));
const Training = lazy(() => import('./pages/Training.jsx'));
const Lab = lazy(() => import('./pages/Lab.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Services = lazy(() => import('./pages/Services.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Faq = lazy(() => import('./pages/Faq.jsx'));
const DriveWithUs = lazy(() => import('./pages/DriveWithUs.jsx'));
const legal = (k) => lazy(() => import('./pages/Legal.jsx').then((m) => ({ default: m[k] })));
const PrivacyPolicy = legal('PrivacyPolicy');
const TermsOfService = legal('TermsOfService');
const DriverPolicy = legal('DriverPolicy');

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      // The page may still be loading, so look for the target a few times.
      let n = 0;
      const t = setInterval(() => {
        const el = document.getElementById(hash.slice(1));
        if (el) el.scrollIntoView();
        if (el || ++n > 40) clearInterval(t);
      }, 60);
      return () => clearInterval(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ScrollManager />
      <Header />
      <div className="flex-1">
        <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/rides" element={<Rides />} />
          <Route path="/operations" element={<Operations />} />
          <Route path="/lens" element={<Lens />} />
          <Route path="/ai-training" element={<Training />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/drive-with-us" element={<DriveWithUs />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="/driver-policy" element={<DriverPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
