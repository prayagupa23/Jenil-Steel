import { useEffect, useState, useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import jswLogo from '../assets/images/jsw-logo-jv.webp';
import rinlLogo from '../assets/webp_images/Rashtriya_Ispat_Nigam.svg.webp';
// import sailLogo '../assets/webp_images/sail.webp';
import tataLogo from '../assets/webp_images/tata-steel-logo.webp';
import legacyImage from '../assets/webp_images/legacy.webp';
import JenilAdvantage from '../components/JenilAdvantage';
import HowWeWork from '../components/HowWeWork';
import Testimonials from '../components/Testimonials';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';

const VideoTestimonials = lazy(() => import('../components/VideoTestimonials'));

function DeferredVideoTestimonials() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ minHeight: isVisible ? undefined : '520px' }}>
      {isVisible ? (
        <Suspense fallback={<div style={{ minHeight: '520px' }} aria-hidden="true" />}>
          <VideoTestimonials />
        </Suspense>
      ) : null}
    </div>
  );
}
import mukundLogo from '../assets/webp_images/mukund.webp';
import nicoLogo from '../assets/webp_images/nico.webp';
import eslLogo from '../assets/webp_images/esl.webp';
import sailLogo from '../assets/webp_images/sail.webp';
import bhushanLogo from '../assets/webp_images/bhushanLogo.webp';
import jindalLogo from '../assets/webp_images/jindalLogo.webp';
import vedantaLogo from '../assets/webp_images/vedantaLogo.webp';

const stats = [
  { value: 75, suffix: '+', label: 'YEARS EXPERIENCE' },
  { value: 1000, suffix: '+', label: 'SATISFIED CUSTOMERS' },
  { value: 50, suffix: '+', label: 'INDUSTRIES SERVED' },
  { value: 1, suffix: '', label: 'PAN INDIA PRESENCE' },
];

const logos = [jswLogo, rinlLogo, tataLogo, mukundLogo, nicoLogo, eslLogo, sailLogo, bhushanLogo, jindalLogo, vedantaLogo];

const legacyStats = [
  { value: 75, suffix: '+', label: 'YEARS IN INDUSTRY' },
  { value: 50, suffix: '+', label: 'SUPPLIERS' },
  { value: 300, suffix: '+', label: 'ACTIVE CUSTOMERS' },
  { value: 200, suffix: '+', label: 'SKU' },
];

function Counter({ value, suffix, cycle }) {
  const ref = useRef(null);

  useEffect(() => {
    let startTime = null;
    const duration = 2000;
    let frameId = null;
    let lastDisplayed = -1;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const current = Math.floor(progress * value);
      if (current !== lastDisplayed && ref.current) {
        ref.current.textContent = current.toLocaleString() + suffix;
        lastDisplayed = current;
      }
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else if (ref.current) {
        ref.current.textContent = value.toLocaleString() + suffix;
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [cycle, value, suffix]);

  return <span ref={ref}>{(0).toLocaleString() + suffix}</span>;
}

function Home() {
  const [countCycle, setCountCycle] = useState(0);
  const heroVideoRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCountCycle((prev) => prev + 1);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    const loadVideo = () => {
      video.load();
      const p = video.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(loadVideo, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const t = setTimeout(loadVideo, 400);
    return () => clearTimeout(t);
  }, []);

  const handleCommitmentMove = (event) => {
    const element = event.currentTarget;
    const bounds = element.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    element.style.setProperty('--commitment-x', `${x}%`);
    element.classList.add('is-active');
  };

  const handleCommitmentLeave = (event) => {
    event.currentTarget.classList.remove('is-active');
  };

  return (
    <main className="home-page">
      <section className="hero">
        <video
          ref={heroVideoRef}
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-poster.webp"
          preload="none"
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay" />

        <div className="hero-content">
          {/* <p className="hero-tagline">ESTABLISHED 1948</p> */}
          <h1>
            Trust.
            <br />
            Reliability.
            <br />
            <span
              className="commitment-interactive"
              onMouseMove={handleCommitmentMove}
              onMouseLeave={handleCommitmentLeave}
            >
              Commitment.
            </span>
          </h1>
          <p className="hero-subtext">
            Jenil Steel Pvt. Ltd. - your one stop steel solutions partner.
            Premium Wire Rod Coils, structural steel, and integrated solutions for
            construction that stands the test of time.
          </p>

          <div className="hero-actions">
            <Link to="/products" className="btn btn-primary btn-creative">
              <span>Explore Products</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="stats">
        {stats.map((item) => (
          <article key={item.label} className="stat-card">
            <h3>
              {item.label === 'PAN INDIA PRESENCE' ? (
                'India'
              ) : (
                <Counter
                  key={`${item.label}-${countCycle}`}
                  value={item.value}
                  suffix={item.suffix}
                  cycle={countCycle}
                />
              )}
            </h3>
            <p>{item.label}</p>
          </article>
        ))}
      </section>

      <section className="legacy-section">
        <div className="legacy-inner">
          <div className="legacy-content">
            <p className="legacy-eyebrow">LEGACY &amp; LEADERSHIP</p>
            <h2 className="legacy-heading">
              Forging Industrial Excellence Since 1948
            </h2>
            <p className="legacy-text">
              Founded on the principles of integrity and engineering excellence,
              Jenil Steel has evolved from a local trading house into a national
              steel powerhouse. Our legacy is built on precision.
            </p>
            <p className="legacy-text">
              Our mission remains unchanged: to provide the backbone of progress
              for the industries that shape our future.
            </p>
            <div className="legacy-stats-grid">
              {legacyStats.map((item) => (
                <article key={item.label} className="legacy-stat">
                  <h3>
                    <Counter
                      key={`legacy-${item.label}-${countCycle}`}
                      value={item.value}
                      suffix={item.suffix}
                      cycle={countCycle}
                    />
                  </h3>
                  <p>{item.label}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="legacy-visual">
            <span className="legacy-corner legacy-corner-tl" aria-hidden="true" />
            <span className="legacy-corner legacy-corner-br" aria-hidden="true" />
            <div className="legacy-image-wrap">
              <img src={legacyImage} alt="Jenil Steel leadership in industrial facility" loading="lazy" decoding="async" />
            </div>
          </div>
        </div>
      </section>
      
      <JenilAdvantage/>

      <section className="clients-strip">
        <p className="clients-title">Our Principal Suppliers</p>
        
        {/* Add this wrapper to handle the left & right fade gradient */}
        <div className="marquee-fade-container">
          <div className="marquee-track">
            <div className="marquee-content">
              {[...logos, ...logos, ...logos].map((logo, idx) => (
                <div className="client-logo" key={`${logo}-${idx}`}>
                  <img src={logo} alt="Customer logo" loading="lazy" decoding="async" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* <hr className="custom-line" /> */}
      <HowWeWork/>
      <Testimonials/>
      <DeferredVideoTestimonials/>
      <CTASection/>
      <Footer/>

    </main>
  );
}

export default Home;
