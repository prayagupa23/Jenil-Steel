import { motion } from "framer-motion";
import Footer from "../components/Footer";
import maheshLodayaImage from "../assets/employee_images/head_of_accounts_MaheshLodaya.jpeg";
import deepakLodhaImage from "../assets/employee_images/head_of_logistics_DeepakLodha.jpeg";
import simpyJiImage from "../assets/employee_images/simpyJI.jpeg";
import "./Careers.css";

const teamMembers = [
  {
    id: 1,
    name: "Mahesh Lodaya",
    role: "Head of Accounts",
    image: maheshLodayaImage,
  },
  {
    id: 2,
    name: "Deepak Lodha",
    role: "Head of Logistics",
    image: deepakLodhaImage,
  },
  {
    id: 3,
    name: "Simpy Ji",
    image: simpyJiImage,
  }
];

// Industrial Vector Icons
const Icons = {
  Home: () => (
    <svg className="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  ),
  Growth: () => (
    <svg className="svg-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 20h20"/>
      <path d="m6 16 6-6 4 4 6-8"/>
      <path d="M18 6h4v4"/>
    </svg>
  ),
  Shield: () => (
    <svg className="svg-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>
  ),
  Clock: () => (
    <svg className="svg-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  Cpu: () => (
    <svg className="svg-icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <path d="M15 2v2M9 2v2M15 20v2M9 20v2M2 15h2M2 9h2M20 15h2M20 9h2"/>
    </svg>
  )
};

function CareersHero() {
  return (
    <section className="careers-hero">
      <div className="hero-bg-careers">
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80](https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=80"
          alt="Industrial Office Setup"
          className="hero-bg-img-careers"
          fetchPriority="high"
          decoding="async"
        />
        <div className="hero-overlay-careers" />
      </div>
      
      <div className="hero-content-careers">
        <nav className="hero-breadcrumbs-careers">
          <a href="/" className="breadcrumb-link-careers">
            <svg className="breadcrumb-home-svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
            Home
          </a>
          <span className="breadcrumb-separator-careers">|</span>
          <span className="breadcrumb-current-careers">Careers</span>
        </nav>
        
        <h1 className="hero-heading-careers">
          Build Your <span className="hero-heading-accent-careers">Career Future</span>
        </h1>
      </div>
    </section>
  );
}

function TeamMemberCard({ member, index }) {
  return (
    <motion.article
      className="team-member-card"
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
    >
      <div className="team-member-image-wrap">
        <img className="team-member-image" src={member.image} alt={member.name} loading="lazy" />
      </div>
      <div className="team-member-info">
        <h3 className="team-member-name">{member.name}</h3>
        {member.role && <p className="team-member-role">{member.role}</p>}
      </div>
    </motion.article>
  );
}

function TeamSection() {
  return (
    <section className="team-section">
      <div className="container">
        <div className="section-header centered">
          <div className="section-label centered-label">
            <span className="label-line" />
            OUR TEAM
            <span className="label-line" />
          </div>
          
          <h2 className="section-title">
            Meet the <span className="accent-text">Team</span>
          </h2>
          
          <p className="section-subtitle">
            Meet the people behind our accounts, logistics, and day-to-day operations.
          </p>
        </div>
        
        <div className="team-members-grid">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyJoinUs() {
  const benefits = [
    {
      icon: <Icons.Growth />,
      title: "Career Advancement",
      desc: "Structured advancement pathways and skill-building programs for engineering professionals."
    },
    {
      icon: <Icons.Shield />,
      title: "Health & Safety",
      desc: "Strict adherence to industrial safety standards alongside robust family health protection."
    },
    {
      icon: <Icons.Clock />,
      title: "Balanced Environment",
      desc: "Streamlined operational schedules and a respectful, collaborative culture."
    },
    {
      icon: <Icons.Cpu />,
      title: "Industrial Tech",
      desc: "Work alongside advanced metallurgy equipment, ERP logistics systems, and modern facilities."
    }
  ];
  
  return (
    <section className="why-join-us-section">
      <div className="container">
        <div className="section-header centered">
          <div className="section-label centered-label">
            <span className="label-line" />
            BENEFITS
            <span className="label-line" />
          </div>
          
          <h2 className="section-title">
            Why Choose <span className="accent-text">Our Team</span>
          </h2>
        </div>
        
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              className="benefit-card interactive-hover"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <div className="benefit-icon">
                {benefit.icon}
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-desc">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Careers() {
  return (
    <div className="careers-page">
      <CareersHero />
      <TeamSection />
      <WhyJoinUs />
      <Footer />
    </div>
  );
}