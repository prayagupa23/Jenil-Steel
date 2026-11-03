import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import './App.css';
import loadingScreenVideo from './assets/loading-screen.mp4';
import logo from './assets/logo/logo2.png';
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
  const [introStage, setIntroStage] = useState(() =>
    INTRO_ENABLED && shouldShowIntro() ? 'welcome' : 'done'
  );
  const videoRef = useRef(null);
  const isIntroActive = introStage !== 'done';

  useEffect(() => {
    if (!isIntroActive) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isIntroActive]);

  const handleLaunch = () => {
    try {
      sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
    } catch {
      // Session storage can be unavailable in some browser privacy modes.
    }

    if (!videoRef.current) {
      setIntroStage('done');
      return;
    }

    try {
      const playback = videoRef.current.play();
      setIntroStage('video');
      playback?.catch(() => setIntroStage('done'));
    } catch {
      setIntroStage('done');
    }
  };

  const handleIntroEnded = () => setIntroStage('fading');

  const handleIntroTransitionEnd = (event) => {
    if (
      introStage === 'fading' &&
      event.target === event.currentTarget &&
      event.propertyName === 'opacity'
    ) {
      setIntroStage('done');
    }
  };

  return (
    <BrowserRouter>
      <ScrollToTop/>
      <TitleManager/>
      <div
        className={`app-content${isIntroActive && introStage !== 'fading' ? ' app-content-hidden' : ''}`}
        aria-hidden={isIntroActive}
        inert={isIntroActive}
      >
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
      {(introStage === 'welcome' || introStage === 'video') && (
        <main
          className={`launch-screen${introStage === 'video' ? ' launch-screen-fading' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="launch-title"
          aria-hidden={introStage !== 'welcome'}
        >
          <div className="launch-screen-grid" aria-hidden="true" />
          <div className="launch-screen-glow launch-screen-glow-left" aria-hidden="true" />
          <div className="launch-screen-glow launch-screen-glow-right" aria-hidden="true" />
          <div className="launch-screen-content">
            <img className="launch-screen-logo" src={logo} alt="Jenil Steel Pvt. Ltd." />
            <p className="launch-screen-eyebrow">A NEW CHAPTER BEGINS</p>
            <h1 id="launch-title">
              Our new website
              <span> is now live.</span>
            </h1>
            <p className="launch-screen-message">
              Celebrating a new digital home, built on the trust, reliability and commitment
              that have always defined Jenil Steel.
            </p>
            <button className="launch-screen-button" type="button" onClick={handleLaunch}>
              <span>Launch</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>
            <p className="launch-screen-signoff">Jenil Steel Pvt. Ltd. <span>·</span> Trust. Reliability. Commitment.</p>
          </div>
          <div className="launch-screen-corner launch-screen-corner-top" aria-hidden="true" />
          <div className="launch-screen-corner launch-screen-corner-bottom" aria-hidden="true" />
        </main>
      )}
      {introStage !== 'done' && (
        <div
          className={`intro-video-overlay${introStage === 'welcome' ? ' intro-video-overlay-preload' : ''}${introStage === 'video' ? ' intro-video-overlay-entering' : ''}${introStage === 'fading' ? ' intro-video-overlay-fading' : ''}`}
          aria-hidden="true"
          onTransitionEnd={handleIntroTransitionEnd}
        >
          <video
            ref={videoRef}
            className="intro-video"
            src={loadingScreenVideo}
            muted
            playsInline
            preload="none"
            onEnded={() => {
              if (introStage === 'video') handleIntroEnded();
            }}
            onError={() => setIntroStage('done')}
          />
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;