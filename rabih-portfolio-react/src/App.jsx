import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import HeroChart from './components/HeroChart/HeroChart';
import Home from './pages/Home';
import Christmas from './components/Christmas/Christmas';
import SeasonBackdrop from './components/Christmas/SeasonBackdrop';

const Videos = lazy(() => import('./pages/Videos'));

function PageFallback() {
  return (
    <div style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', color: 'var(--text-muted)' }}>
      Loading…
    </div>
  );
}

export default function App() {
  return (
    <div className="site-shell">
      <div className="site-chart-background">
        <HeroChart />
      </div>
      <SeasonBackdrop />
      <div className="site-content">
        <ScrollToTop />
        <Christmas />
        <Navbar />
        <main>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/videos" element={<Videos />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  );
}