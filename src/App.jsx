import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import './App.css';
import loadingScreenVideo from './assets/loading-screen.mp4';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import Home from './pages/Home';
import ScrollToTop from './components/ScrollToTop';
import TitleManager from './components/TitleManager';

const Services = lazy(() => import('./pages/Services'));
const Products = lazy(() => import('./pages/Products'));
const CSR = lazy(() => import('./pages/CSR'));
const Contact = lazy(() => import('./pages/Contact'));
const About = lazy(() => import('./pages/About'));
const Reach = lazy(() => import('./pages/Reach'));
const Careers = lazy(() => import('./pages/Careers'));
// import MiddleScrollToTop from './components/MiddleScrollToTop';

const INTRO_SESSION_KEY = 'jenil-steel-intro-played';
const INTRO_ENABLED = import.meta.env.VITE_ENABLE_INTRO !== 'false';

function shouldShowIntro() {
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
  } catch {
    return true;
  }
}

function App() {
  const [isIntroVisible, setIsIntroVisible] = useState(
    INTRO_ENABLED && shouldShowIntro
  );
  const [isIntroFading, setIsIntroFading] = useState(false);
  const videoRef = useRef(null);
  const hasAttemptedPlayback = useRef(false);

  useEffect(() => {
    if (!isIntroVisible) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Session storage can be unavailable in some browser privacy modes.
    }

    if (!hasAttemptedPlayback.current) {
      hasAttemptedPlayback.current = true;
      const playback = videoRef.current?.play();
      playback?.catch(() => setIsIntroVisible(false));
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isIntroVisible]);

  const handleIntroEnded = () => {
    setIsIntroFading(true);
  };

  const handleIntroTransitionEnd = (event) => {
    if (event.target === event.currentTarget && event.propertyName === 'opacity') {
      setIsIntroVisible(false);
    }
  };

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <TitleManager/>
      <div className={`app-content${isIntroVisible && !isIntroFading ? ' app-content-hidden' : ''}`} aria-hidden={isIntroVisible} inert={isIntroVisible}>
        <div className="site-shell">
          <Navbar />
          <Suspense fallback={<div style={{ minHeight: '60vh' }} aria-hidden="true" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/products" element={<Products />} />
              <Route path="/reach" element={<Reach />} />
              <Route path="/csr" element={<CSR />} />
              <Route path="/careers" element={<Careers />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
          <WhatsAppButton />
          
          {/* <MiddleScrollToTop/> */}
        </div>
      </div>
      {isIntroVisible && (
        <div
          className={`intro-video-overlay${isIntroFading ? ' intro-video-overlay-fading' : ''}`}
          aria-hidden="true"
          onTransitionEnd={handleIntroTransitionEnd}
        >
          <video
            ref={videoRef}
            className="intro-video"
            src={loadingScreenVideo}
            autoPlay
            muted
            playsInline
            preload="auto"
            onEnded={handleIntroEnded}
            onError={() => setIsIntroVisible(false)}
          />
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;