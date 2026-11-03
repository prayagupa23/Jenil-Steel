// About.jsx

import React, { useState, useEffect, useRef } from "react";
import Footer from "../components/Footer";
import Awards from "../components/Awards";
import jswLogo from "../assets/images/jsw-logo-jv.webp";
import rinlLogo from "../assets/webp_images/Rashtriya_Ispat_Nigam.svg.webp";
import tataLogo from "../assets/webp_images/tata-steel-logo.webp";
import "./About.css";
import about1 from '../assets/webp_images/about1.webp';
import { useInView as useInViewObs } from "react-intersection-observer";
import { motion, AnimatePresence } from "framer-motion";
import mukundLogo from '../assets/webp_images/mukund.webp';
import nicoLogo from '../assets/webp_images/nico.webp';
import eslLogo from '../assets/webp_images/esl.webp';
import sailLogo from '../assets/webp_images/sail.webp';
import bhushanLogo from '../assets/webp_images/bhushanLogo.webp';
import jindalLogo from '../assets/webp_images/jindalLogo.webp';
import vedantaLogo from '../assets/webp_images/vedantaLogo.webp';
import fastDelivery from '../assets/webp_images/truck.webp';
import productDev from '../assets/webp_images/product_dev.webp';
import productMix from '../assets/webp_images/product_mix.webp';
import tailoredSol from '../assets/webp_images/tailored_solution.webp';
import sizeMax from '../assets/webp_images/sizeMax.webp';

const logos = [jswLogo, rinlLogo, tataLogo, mukundLogo, nicoLogo, eslLogo, sailLogo, bhushanLogo, jindalLogo, vedantaLogo];

/* ─── DATA ARRAYS ─── */
const VALUES = [
  {
    icon: '◈',
    title: 'Our Mission',
    desc: 'To provide the highest quality steel products at competitive prices with unmatched service.',
  },
  {
    icon: '◈',
    title: 'Our Vision',
    desc: 'To be the most trusted steel partner in India, known for quality, reliability, and innovation.',
  },
  {
    icon: '◈',
    title: 'Our Values',
    desc: 'Trust, Reliability, and Commitment — the three pillars since 1948.',
  },
  {
    icon: '◈',
    title: 'Trust',
    desc: 'For over 7 decades, we have built lasting relationships founded on trust and reliability.',
  },
];

const MILESTONES = [
  { year: '1948', title: 'The Foundation', desc: 'Tulsidas Mehta and Jethalal Doshi established an Iron Trading Company for distribution of Iron and Steel Products.' },
  { year: '1972', title: 'Affiliation with Mukand', desc: 'Began our long-standing affiliation with Mukand.' },
  { year: '1988', title: 'Mahalaxmi & Jenil Steel Corporation', desc: 'Established Mahalaxmi & Jenil Steel Corporation, which focused on distribution of Wire Rods & Wires.' },
  { year: '1989', title: 'Associated with SAIL', desc: 'Became associated with Steel Authority of India.' },
  { year: '1991', title: 'Pan-India RINL Distributorship', desc: 'Achieved pan-India distributorship of RINL.' },
  { year: '1996', title: 'Best Sales Performance', desc: 'Emerged as best performer for sales of wire rods by RINL.' },
  { year: '2002', title: 'Jenil Steel Pvt. Ltd.', desc: 'Establishment of Jenil Steel Private Limited.' },
  { year: '2006', title: 'Tata Steel Partnership', desc: 'Started our business relationship with Tata Steel.' },
  { year: '2008', title: 'Ventured into Imports', desc: 'Ventured into imports of steel products, predominantly wire rod coils, to meet booming market needs.' },
  { year: '2010', title: 'Enhanced Product Portfolio', desc: 'Consistently enhanced product portfolio by adding high carbon & carbon steel wire rods.' },
  { year: '2012', title: 'JSPL Partnership', desc: 'Tie-up and business development partnership with Jindal Steel and Power Limited (Patratu).' },
  { year: '2013', title: 'Expanding Scope', desc: 'Identified gaps in the market and kept adding more products (electrode grades) within our scope.' },
  { year: '2014', title: 'Global Credit Lines', desc: 'Developed credit lines, onboarded various bankers and started imports from Ukraine, China, Russia etc.' },
  { year: '2015', title: 'High Carbon Basket', desc: 'Began partnership with Electrosteel & Usha Martin for high carbon product basket.' },
  { year: '2018', title: 'Alloy Steel & Auto Grades', desc: 'Ventured into Alloy Steel & Specialised Wire Rods with focus on Auto Grades, procured from JSW Salem.' },
  { year: '2019', title: 'Tata Steel & Neco Jaiswal', desc: 'Business affiliation with Tata Steel Long Products Limited for alloy steel grades & Neco Jaiswal for high carbon wire rods.' },
  { year: '2022', title: 'Turnkey Solutions', desc: 'Expanded into turnkey solutions for industrial and agricultural projects.' },
  { year: '2025', title: 'Supplier MOUs', desc: 'Successfully completed MOUs with all suppliers.' }
];

const TEAM_MEMBERS = [
  { id: 0, name: 'Chandresh T Mehta', role: 'Director', details: 'With an expertise of over five decades, Chandresh Mehta has played a pivotal role in driving significant growth, expanding the business by a remarkable fourfold. His exceptional leadership ensures effective utilization of resources, fostering continuous growth and success.', image: 'https://z-cdn-media.chatglm.cn/files/3cbf4b2b-546b-4f91-b7b1-22c398497641.jpg?auth_key=1880034665-bd94b6957e4040d98f5c1c1a516cde6c-0-37231e8e7dccd69cb7a3e40934baaf00' },
  { id: 1, name: 'Bhavnesh J Doshi', role: 'Director', details: 'Leveraging his extensive four-decade experience, Bhavnesh Doshi plays a pivotal role in strategically orchestrating financial activities. He constructively challenges our commercial team, ensuring insightful decision-making.', image: 'https://z-cdn-media.chatglm.cn/files/e50c6d72-4850-4580-b5e4-1ad39c82e34e.jpg?auth_key=1880034665-ec18cd8f390c4ef2aa9044ce59de0157-0-599eed35849935ffa174203a822e3989' },
  { id: 2, name: 'Jenil C Mehta', role: 'Business Head', details: 'Jenil brings 23 years of experience to Jenil Steel. He looks after the company\'s digital footprint, sales and day-to-day operations, making sure every customer inquiry, order and delivery is handled with speed and care. He holds an Executive FMBA from SP Jain, Mumbai, and combines that formal training with more than two decades of hands-on experience in the business.', image: 'https://z-cdn-media.chatglm.cn/files/07cb192e-58a9-47fa-92e5-0e15f6871092.jpg?auth_key=1880034665-992da53f92cd45c1ae7caac4c806c99e-0-3f0f564dd67c17700bbed1b512c0fcc1' },
  { id: 3, name: 'Drashti B Doshi', role: 'Business Strategy Manager', details: 'Drashti brings 6 years of experience to Jenil Steel. She looks after the company\'s digital footprint, sales and day-to-day operations, keeping customer communication clear and every order moving smoothly from inquiry to delivery. Her hands-on work across sales and operations makes her an important part of the team customers deal with every day.', image: 'https://z-cdn-media.chatglm.cn/files/09c1192f-8b28-4c6d-b311-c47fe5d6980b.jpg?auth_key=1880034665-22a4ef8c883f4452a32b351e7476c56e-0-af8805c007a5f77d807c60acb4121e04' },
];

/* ─── ANIMATED GRID BACKGROUND ─── */
function BlueprintGrid() {
  return (
    <div className="blueprint-grid-about" aria-hidden="true">
      <div className="grid-inner-about" />
    </div>
  );
}

/* ─── COUNT-UP FUNCTIONALITY ─── */
function AnimatedCounter({ end, duration = 2 }) {
  const { ref, inView } = useInViewObs({
    triggerOnce: true,
    threshold: 0.3,
  });

  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime = null;
    const durationMs = duration * 1000;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      
      const currentCount = Math.min(
        Math.floor((progress / durationMs) * end),
        end
      );

      setCount(currentCount);

      if (progress < durationMs) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

/* ─── HERO SECTION ─── */
function HeroSection() {
  return (
    <section className="hero-section-about">
      <div className="hero-bg-about">
        <img
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1800&q=80"
          alt="Steel factory"
          className="hero-bg-img-about"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay-about" />
      </div>

      <div className="hero-content-about">
        <nav className="hero-breadcrumbs-about">
          <a href="/" className="breadcrumb-link-about">
            <svg className="breadcrumb-home-svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            Home
          </a>
          <span className="breadcrumb-separator-about">|</span>
          <span className="breadcrumb-current-about">About</span>
        </nav>
        <h1 className="hero-heading-about">
          About <span className="hero-heading-accent-about">Us</span>
        </h1>
      </div>
    </section>
  );
}

/* ─── ABOUT CONTENT SECTION ─── */
function AboutContent() {
  const { ref, inView } = useInViewObs({ threshold: 0.2, triggerOnce: true });

  return (
    <section className="about-section-about" ref={ref}>
      {/* <BlueprintGrid /> */}

      <div className="about-container-about">
        <div className="about-left-about">
          <div className="section-label-about">
            <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease' }} />
            WHO WE ARE
          </div>

          <h2 className="about-heading-about">
            Our commitment<br />
            <span className="accent-text-about">to excellence.</span>
          </h2>

          <p className="about-body-about">
            Since 1948, our family has been delivering trust through steel. Jenil Steel Pvt. Ltd. carries forward a legacy of quality, transparency, and customer satisfaction that has been the cornerstone of our journey for over seven decades.
          </p>

          <p className="about-body-about">
            Wire Rod Coils are our specialty. We specialize in sourcing and supplying wire rod coils across all grades and sizes. We specialize in TMT bars, structural steel, MS angles, channels, beams, and a comprehensive range of steel products. With a state-of-the-art facility and a dedicated logistics network, we ensure timely delivery across the region.
          </p>

          <div className="about-divider-about" />
        </div>

        <div className="about-right-about">
          <div className="about-img-primary-about">
            <div className="img-inner-wrapper">
              <img src={about1} alt="Steel warehouse" loading="lazy" decoding="async" />
              <div className="img-overlay-about" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── VALUES SECTION ─── */
function ValueCard({ value, index, inView }) {
  return (
    <motion.div
      className="value-card-about"
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
    >
      <div className="card-shine-about" aria-hidden="true" />
      <div className="card-glow-about" aria-hidden="true" />
      <span className="card-icon-about">{value.icon}</span>
      <div className="card-accent-line-about" />
      <h3 className="card-title-about">{value.title}</h3>
      <p className="card-desc-about">{value.desc}</p>
      <div className="card-corner-about card-corner--tl-about" />
      <div className="card-corner-about card-corner--br-about" />
    </motion.div>
  );
}

function ValuesSection() {
  const [ref, inView] = useInViewObs({ threshold: 0.15, triggerOnce: true });

  return (
    <section className="values-section-about" ref={ref}>
      <BlueprintGrid />
      <div className="section-header-about">
        <div className="section-label-about centered-about">
          <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease 0.2s' }} />
          OUR VALUES
          <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease 0.2s' }} />
        </div>

        <h2 className="section-heading-about">
          Our Mission. <span className="accent-text-about">Our Vision.</span>
        </h2>
      </div>

      <div className="values-grid-about">
        {VALUES.map((v, i) => (
          <ValueCard key={v.title} value={v} index={i} inView={inView} />
        ))}
      </div>
    </section>
  );
}

/* ─── TIMELINE SECTION (DRAGGABLE AUTO-SCROLL) ─── */
function TimelineSection() {
  const { ref, inView } = useInViewObs({ threshold: 0.1, triggerOnce: true });
  const trackRef = useRef(null);
  const dragState = useRef({ offset: 0, dragging: false, startX: 0, startOffset: 0 });

  useEffect(() => {
    const track = trackRef.current;
    const s = dragState.current;
    let raf;

    const apply = () => {
      track.style.transform = `translateX(${s.offset}px)`;
    };

    const wrap = () => {
      const w = track.scrollWidth / 3;
      while (w > 0 && s.offset <= -w) s.offset += w;
      while (w > 0 && s.offset > 0) s.offset -= w;
    };

    const tick = () => {
      if (!s.dragging) {
        s.offset -= 0.6;
        wrap();
        apply();
      }
      raf = requestAnimationFrame(tick);
    };

    const onPointerDown = (e) => {
      s.dragging = true;
      s.startX = e.clientX;
      s.startOffset = s.offset;
      track.classList.add('scrolling-active');
    };

    const onPointerMove = (e) => {
      if (!s.dragging) return;
      s.offset = s.startOffset + (e.clientX - s.startX);
      wrap();
      apply();
    };

    const onPointerUp = () => {
      s.dragging = false;
      track.classList.remove('scrolling-active');
    };

    track.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, []);

  return (
    <section className="timeline-section-about-hz" ref={ref}>
      <div className="section-header-about">
        <div className="section-label-about centered-about">
          <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease' }} />
          SINCE 1948
          <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease' }} />
        </div>
        <h2 className="section-heading-about">
          Our <span className="accent-text-about">Journey</span>
        </h2>
      </div>

      <div className="timeline-hz-wrapper">
        <div className="timeline-hz-track" ref={trackRef}>
          <div className="timeline-hz-spine" style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)' }} />
          
          {[...MILESTONES, ...MILESTONES, ...MILESTONES].map((item, idx) => (
            <div key={`${item.year}-${idx}`} className="timeline-hz-item">
              <div className="timeline-hz-node-box">
                <div className="timeline-hz-node">
                  <span className="node-inner-about" />
                </div>
              </div>
              <div className="timeline-hz-content">
                <span className="timeline-hz-year">{item.year}</span>
                <h3 className="timeline-hz-title">{item.title}</h3>
                <p className="timeline-hz-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── TEAM SECTION (5S CYCLING AUTOMATIC HOVER) ─── */
function TeamSection() {
  const { ref, inView } = useInViewObs({ threshold: 0.1, triggerOnce: true });
  const [selectedMember, setSelectedMember] = useState(null);

  return (
    <section className="team-section-about" ref={ref}>
      {/* BlueprintGrid component assuming it is defined in your file */}
      {/* <BlueprintGrid /> */}
      
      <div className="section-header-about">
        <div className="section-label-about centered-about">
          <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease' }} />
          LEADERSHIP TEAM
          <span className="label-line-about" style={{ width: inView ? '40px' : '0px', transition: 'width 0.8s ease' }} />
        </div>
        <h2 className="section-heading-about">
          Leadership <span className="accent-text-about">Team</span>
        </h2>
      </div>

      {/* Grid Layout Container */}
      <div className="team-grid-about">
        {TEAM_MEMBERS.map((member) => (
          <div 
            key={member.id} 
            className="team-card-about"
            onClick={() => setSelectedMember(member)}
          >
            <div className="team-card-img-wrapper">
              <img src={member.image} alt={member.name} loading="lazy" decoding="async" />
              <div className="team-card-overlay-gradient" />
            </div>

            <div className="team-card-info">
              <div className="team-card-header-row">
                <div className="team-card-meta">
                  <h3 className="team-card-name">{member.name}</h3>
                  <p className="team-card-role">{member.role}</p>
                </div>
                
                {/* Interactive Plus Action Button */}
                <button 
                  className="team-card-plus-btn"
                  aria-label={`View details for ${member.name}`}
                  onClick={(e) => {
                    e.stopPropagation(); // Prevents firing duplicate click events
                    setSelectedMember(member);
                  }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="team-card-bracket-tr" />
            <div className="team-card-bracket-bl" />
          </div>
        ))}
      </div>

      {/* Interactive Profile Modal (Framer Motion managed portal layout) */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div 
            className="team-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMember(null)}
          >
            <motion.div 
              className="team-modal-card"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()} // Prevents accidental background closing clicks
            >
              {/* Close Button Button Element */}
              <button 
                className="team-modal-close-btn" 
                onClick={() => setSelectedMember(null)}
                aria-label="Close Modal"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>

              <div className="team-modal-body">
                {/* Left Side: Dynamic Image Layout */}
                <div className="team-modal-img-container">
                  <img src={selectedMember.image} alt={selectedMember.name} decoding="async" />
                  <div className="team-modal-caption">
                    <h3 className="team-modal-name">{selectedMember.name}</h3>
                    <p className="team-modal-role">{selectedMember.role}</p>
                  </div>
                </div>

                {/* Right Side: Bio Text Content Panel */}
                <div className="team-modal-bio-container">
                  <p className="team-modal-bio-text">
                    {selectedMember.details}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── CLIENTS MARQUEE STRIP ─── */
function ClientsStrip() {
  return (
    <section className="clients-strip-about">
      <p className="clients-title-about">Our Principal Suppliers</p>
      <div className="marquee-fade-container-about">
        <div className="marquee-track-about">
          <div className="marquee-content-about">
            {[...logos, ...logos, ...logos].map((logo, idx) => (
              <div className="client-logo-about" key={`${logo}-${idx}`}>
                <img src={logo} alt="Customer logo" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}



/* ─── MAIN COMPONENT PAGE LAYOUT ─── */
export default function About() {
  return (
    <div className="about-page">
      <HeroSection />
      <AboutContent />
      <Awards />
      {/* Our USP Section - Marquee Cards */}
      <section className="about-usp-marquee-section">
        <div className="about-usp-marquee-header">
          <h3 className="about-usp-title">Our USPs</h3>
        </div>
        <div className="about-usp-marquee-wrapper">
          <div className="about-usp-marquee-track">
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={fastDelivery} alt="Just In Time Delivery" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Just In Time Delivery</h4>
                <p className="about-usp-card-desc">Precision-driven, always on schedule</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={productDev} alt="Product Development" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Product Development</h4>
                <p className="about-usp-card-desc">Custom steel solutions engineered for your industry</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={productMix} alt="Product Mix" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Product Mix</h4>
                <p className="about-usp-card-desc">High-quality steel range for diverse applications</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={tailoredSol} alt="Tailored Solutions" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Tailored Solutions</h4>
                <p className="about-usp-card-desc">Custom steel solutions for unique client needs</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={sizeMax} alt="Size Max" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Size Mix</h4>
                <p className="about-usp-card-desc">Diverse size options for every requirement</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={fastDelivery} alt="Just In Time Delivery" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Just In Time Delivery</h4>
                <p className="about-usp-card-desc">Precision-driven, always on schedule</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={productDev} alt="Product Development" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Product Development</h4>
                <p className="about-usp-card-desc">Custom steel solutions engineered for your industry</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={productMix} alt="Product Mix" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Product Mix</h4>
                <p className="about-usp-card-desc">Quality steel range for diverse applications</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={tailoredSol} alt="Tailored Solutions" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Tailored Solutions</h4>
                <p className="about-usp-card-desc">Custom steel solutions for unique needs</p>
              </div>
            </div>
            <div className="about-usp-card">
              <div className="about-usp-image-wrapper">
                <img src={sizeMax} alt="Size Max" className="about-usp-image" loading="lazy" decoding="async" />
              </div>
              <div className="about-usp-content">
                <h4 className="about-usp-card-title">Size Mix</h4>
                <p className="about-usp-card-desc">Diverse size options for every requirement</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ValuesSection />
      <TimelineSection />
      <ClientsStrip />
      <TeamSection />
      <Footer />
    </div>
  );
}