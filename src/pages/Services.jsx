import Footer from "../components/Footer";
import "./Services.css";
import agriculture from '../assets/webp_images/agriculture.webp';
import engineering from '../assets/webp_images/engineering.webp';
import defence from '../assets/webp_images/defence.webp';
import infrastructure from '../assets/webp_images/infrastructure.webp';
import powerelectric from '../assets/webp_images/powerelectric.webp';
import automobiles from '../assets/webp_images/automobiles.webp';
import jswLogo from "../assets/images/jsw-logo-jv.webp";
import rinlLogo from "../assets/webp_images/Rashtriya_Ispat_Nigam.svg.webp";
import tataLogo from "../assets/webp_images/tata-steel-logo.webp";
import mukundLogo from '../assets/webp_images/mukund.webp';
import nicoLogo from '../assets/webp_images/nico.webp';
import eslLogo from '../assets/webp_images/esl.webp';
import sailLogo from '../assets/webp_images/sail.webp';
import bhushanLogo from '../assets/webp_images/bhushanLogo.webp';
import jindalLogo from '../assets/webp_images/jindalLogo.webp';
import vedantaLogo from '../assets/webp_images/vedantaLogo.webp';
import aboutIndustry from '../assets/webp_images/about-industry.webp';

const logos = [jswLogo, rinlLogo, tataLogo, mukundLogo, nicoLogo, eslLogo, sailLogo, bhushanLogo, jindalLogo, vedantaLogo];

const services = [
  {
    id: 1,
    title: "Infrastructure & Construction",
    description: "Building bridges, highways, commercial buildings and cities with certified TMT bars and structural steel, delivered to site when the project needs it.",
    image: infrastructure,
  },
  {
    id: 2,
    title: "Power & Electric",
    description: "Strengthening power generation, transmission and electrical networks with reliable steel and wire products for long-life infrastructure.",
    image: powerelectric,
  },
  {
    id: 3,
    title: "Automobiles & Forging",
    description: "Driving automotive manufacturing with quality-grade steel for components, springs, fasteners and engineering parts that meet strict standards.",
    image: automobiles,
  },
  {
    id: 4,
    title: "Agriculture",
    description: "Powering farms with certified wire rod and steel for fencing, irrigation systems, farm equipment and storage structures, supplied on time, season after season.",
    image: agriculture,
  },
  {
    id: 5,
    title: "Engineering",
    description: "Fueling fabrication and manufacturing with the right grades for machinery, fasteners and precision components, with consistent quality in every delivery.",
    image: engineering,
  },
  {
    id: 6,
    title: "Defense",
    description: "Securing perimeters and critical projects with traceable, certified steel built to meet demanding performance standards.",
    image: defence,
  },
];

function ServiceCard({ service, index }) {
  const cardNumber = String(index + 1).padStart(2, '0'); 

  return (
    <div className="service-card">
      <img src={service.image} alt={service.title} className="card-image" loading="lazy" decoding="async" />
      <div className="card-overlay" />
      <div className="card-hover-number">{cardNumber}</div>
      <div className="card-content">
        <div className="card-accent-line" />
        <h3 className="card-title">{service.title}</h3>
        <p className="card-description">{service.description}</p>
      </div>
    </div>
  );
}

// New Section Component based on your image
function AboutIndustry() {
  return (
    <section className="about-industry-container animate-fade-in-up">
      <div className="about-industry-content">
        
        {/* Left Side: Worker Image with Zoom Frame */}
        <div className="about-industry-image-wrapper">
          <div className="about-industry-image-frame">
            <img 
              src={aboutIndustry}
              alt="Worker in industrial factory" 
              className="about-industry-main-img"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>

        {/* Right Side: Text details */}
        <div className="about-industry-text-wrapper">
          <h2 className="about-industry-heading-services">
            Every Grade. Every Size. Ready Stock.
          </h2>
          <p className="about-industry-subtext-services">
            Jenil Steel caters to a wide range of industries that drive India's growth and development. Our steel solutions serve Infrastructure, Construction, Automotive, Power & Energy, Engineering, Agriculture, Railways, and Defense sectors, providing the strength, durability, and performance required for critical applications. Backed by decades of industry expertise, we help businesses build, manufacture, and innovate with confidence.
          </p>

          <div className="about-industry-features">
            <div className="industry-feature-item">
              <h3>
                <span className="feature-arrow">›</span> Best Quality Services
              </h3>
            </div>
            
            <div className="industry-feature-item">
              <h3>
                <span className="feature-arrow">›</span> We Guarantee Success
              </h3>
            </div>
          </div>
        </div>
        
      </div>
    </section>
  );
}

function ClientsStrip() {
  return (
    <section className="clients-strip-services">
      <p className="clients-title-services">Our Principal Suppliers</p>
      <div className="marquee-fade-container-services">
        <div className="marquee-track-services">
          <div className="marquee-content-services">
            {[...logos, ...logos, ...logos].map((logo, idx) => (
              <div className="client-logo-services" key={`${logo}-${idx}`}>
                <img src={logo} alt="Customer logo" loading="lazy" decoding="async" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <div className="services-page">
      {/* Hero Banner */}
      <section className="services-hero">
        <div className="hero-bg-services">
          <img
            src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=1800&q=80"
            alt="Steel factory"
            className="hero-bg-img-services"
            fetchPriority="high"
            decoding="async"
          />
          <div className="hero-overlay-services" />
        </div>
        <div className="hero-content-services">
          <nav className="hero-breadcrumbs-services">
            <a href="/" className="breadcrumb-link-services">
              <svg className="breadcrumb-home-svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
              </svg>
              Home
            </a>
            <span className="breadcrumb-separator-services">|</span>
            <span className="breadcrumb-current-services">Industries We Serve</span>
          </nav>
          <h1 className="hero-heading-services">
            Industries We <span className="hero-heading-accent-services">Serve</span>
          </h1>
        </div>
      </section>

      {/* Integrated split screen details section */}
      <AboutIndustry />

      {/* Services Section Header */}
      <div className="services-section-header">
        <div className="services-header-accent">
          <span className="accent-line"></span>
          <span className="accent-text">Industries We Serve</span>
        </div>
        <h2 className="services-main-title">What We Do for Our Industries</h2>
        <p className="services-header-subtext">
          We provide high-grade, resilient steel products tailored to meet the strict performance standards and structural requirements of diverse sectors across India.
        </p>
      </div>

      {/* services Grid */}
      <section className="services-section">
        <div className="services-grid">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index}/>
          ))}
        </div>
      </section>
      
      <ClientsStrip/>
      <Footer />
    </div>
  );
}

export default Services;