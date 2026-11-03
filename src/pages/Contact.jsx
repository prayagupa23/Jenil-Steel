  import { useState } from "react";
  import Footer from "../components/Footer";
  import "./Contact.css";

  const INITIAL_FORM_STATE = {
    name: "",
    phone: "",
    email: "",
    product: "",
    quantity: "",
    project_details: ""
  };

  function Contact() {
    const [formState, setFormState] = useState(INITIAL_FORM_STATE);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [feedback, setFeedback] = useState(null);

    const handleChange = (e) => {
      setFormState((currentFormState) => ({
        ...currentFormState,
        [e.target.name]: e.target.value
      }));
      setFeedback(null);
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      if (isSubmitting) return;

      const submission = Object.fromEntries(
        Object.entries(formState).map(([field, value]) => [field, value.trim()])
      );

      if (!submission.name || !submission.phone || !submission.product) {
        setFeedback({
          type: "error",
          message: "Please complete your full name, phone number, and product."
        });
        return;
      }

      const phoneDigits = submission.phone.replace(/\D/g, "");
      if (!/^\+?[\d\s().-]+$/.test(submission.phone) || phoneDigits.length < 7 || phoneDigits.length > 15) {
        setFeedback({
          type: "error",
          message: "Please enter a valid phone number, including the country code if needed."
        });
        return;
      }

      if (submission.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(submission.email)) {
        setFeedback({
          type: "error",
          message: "Please enter a valid email address or leave the email field blank."
        });
        return;
      }

      const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;
      let isValidEndpoint = false;
      if (endpoint) {
        try {
          const parsedEndpoint = new URL(endpoint);
          isValidEndpoint =
            parsedEndpoint.origin === "https://formspree.io" &&
            /^\/f\/[^/]+$/.test(parsedEndpoint.pathname) &&
            !parsedEndpoint.search &&
            !parsedEndpoint.hash;
        } catch {
          isValidEndpoint = false;
        }
      }

      if (!isValidEndpoint) {
        setFeedback({
          type: "error",
          message: "The enquiry form is temporarily unavailable. Please email sales@jenilsteel.com."
        });
        return;
      }

      const payload = {
        ...submission,
        ...(submission.email ? { _replyto: submission.email } : {})
      };

      setIsSubmitting(true);
      setFeedback({ type: "loading", message: "Sending your enquiry..." });

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (response.status === 429) {
          setFeedback({
            type: "error",
            message: "Too many submissions were received. Please wait a moment and try again."
          });
        } else if (response.status === 400 || response.status === 422) {
          setFeedback({
            type: "error",
            message: "We couldn't validate your enquiry. Please check the details and try again."
          });
        } else if (!response.ok) {
          setFeedback({
            type: "error",
            message: "We couldn't send your enquiry right now. Please try again later."
          });
        } else {
          setFormState(INITIAL_FORM_STATE);
          setFeedback({
            type: "success",
            message: "Thank you for your enquiry. Our team will be in touch shortly."
          });
        }
      } catch {
        setFeedback({
          type: "error",
          message: "We couldn't connect to send your enquiry. Please check your connection and try again."
        });
      } finally {
        setIsSubmitting(false);
      }
    };

    return (
      <div className="contact-page">
        {/* Hero Banner */}
        <section className="contact-hero">
          <div className="hero-bg-contact">
            <img
              src="https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=1800&q=80"
              alt="Industrial Architecture"
              className="hero-bg-img-contact"
              fetchPriority="high"
              decoding="async"
            />
            <div className="hero-overlay-contact" />
          </div>
          <div className="hero-content-contact">
            <nav className="hero-breadcrumbs-contact">
              <a href="/" className="breadcrumb-link-contact">
                <svg className="breadcrumb-home-svg" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                </svg>
                Home
              </a>
              <span className="breadcrumb-separator-contact">|</span>
              <span className="breadcrumb-current-contact">Contact Us</span>
            </nav>
            <h1 className="hero-heading-contact">
              Let's build <span className="hero-heading-accent-contact">together</span>
            </h1>
          </div>
        </section>

        {/* Main Interactive Contact Section */}
        <section className="contact-interface-section animate-fade-up">
          <div className="contact-interface-card">
            
            {/* Left Panel: Deep Brand Info Card */}
            <div className="contact-info-panel">
              <div className="info-panel-overlay" />
              <div className="info-panel-content">
                <div className="info-tag-line">
                  <span className="info-accent-dash"></span>
                  Connect With Us
                </div>
                <h2 className="info-title">Have a project in mind? Let's discuss.</h2>
                <p className="info-desc">
                  Get in touch with our technical sales and logistics experts to secure reliable steel supply lines for your operations.
                </p>

                <div className="info-details-list">
                  <div className="info-item">
                    <div className="info-icon-wrapper">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                      </svg>
                    </div>
                    <div>
                      <h4>Call Us Directly</h4>
                      <p>022 8655011245</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon-wrapper">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                        <polyline points="22,6 12,13 2,6"/>
                      </svg>
                    </div>
                    <div>
                      <h4>Email Inquiries</h4>
                      <p>sales@jenilsteel.com</p>
                    </div>
                  </div>

                  <div className="info-item">
                    <div className="info-icon-wrapper">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                    </div>
                    <div>
                      <h4>Headquarters</h4>
                      <p>Excel Plaza, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400075</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Artistic Giant Ghost Watermark Number */}
              <div className="info-panel-watermark">WORK</div>
            </div>

            {/* Right Panel: Premium Creative Form */}
            {/* Right Panel: Form Element Panel updated based on image_0429aa.png */}
            <div className="contact-form-panel">
              <form onSubmit={handleSubmit} className="creative-form" noValidate>
                
                <div className="form-row">
                  <div className="input-group">
                    <input 
                      type="text" 
                      name="name" 
                      required 
                      aria-required="true"
                      value={formState.name} 
                      onChange={handleChange}
                      placeholder=" "
                    />
                    <label>Full Name *</label>
                    <span className="input-bar"></span>
                  </div>
                  
                  <div className="input-group">
                    <input 
                      type="tel" 
                      name="phone" 
                      required 
                      aria-required="true"
                      value={formState.phone || ""} 
                      onChange={handleChange}
                      placeholder=" "
                    />
                    <label>Phone *</label>
                    <span className="input-bar"></span>
                  </div>
                </div>

                <div className="input-group">
                  <input 
                    type="email" 
                    name="email" 
                    autoComplete="email"
                    value={formState.email} 
                    onChange={handleChange}
                    placeholder=" "
                  />
                  <label>Email</label>
                  <span className="input-bar"></span>
                </div>

                <div className="input-group">
                  <input 
                    type="text" 
                    name="product" 
                    required 
                    aria-required="true"
                    value={formState.product || ""} 
                    onChange={handleChange}
                    placeholder=" "
                  />
                  <label>Product *</label>
                  <span className="input-bar"></span>
                </div>

                <div className="input-group">
                  <input 
                    type="text" 
                    name="quantity" 
                    value={formState.quantity || ""} 
                    onChange={handleChange}
                    placeholder=" "
                  />
                  <label>Quantity</label>
                  <span className="input-bar"></span>
                </div>

                <div className="input-group textarea-group">
                  <textarea 
                    name="project_details" 
                    value={formState.project_details} 
                    onChange={handleChange}
                    placeholder=" "
                    rows="5"
                  ></textarea>
                  <label>Project Details</label>
                  <span className="input-bar"></span>
                </div>

                {feedback && (
                  <p
                    className={`contact-form-feedback ${feedback.type}`}
                    role={feedback.type === "error" ? "alert" : "status"}
                    aria-live={feedback.type === "error" ? "assertive" : "polite"}
                  >
                    {feedback.message}
                  </p>
                )}

                <button type="submit" className="contact-submit-btn" disabled={isSubmitting} aria-busy={isSubmitting}>
                  {isSubmitting && <span className="contact-submit-spinner" aria-hidden="true" />}
                  <span>{isSubmitting ? "Sending..." : "Submit Enquiry"}</span>
                  {!isSubmitting && (
                    <svg className="btn-arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  )}
                </button>
              </form>
            </div>

          </div>
        </section>

        {/* Full-Width Light Mode Map Section — Vatva GIDC */}
        <section className="contact-map-section">
          <div className="contact-map-inner">
            <div className="map-card-header">
              <div className="map-tag-accent">
                <span className="map-line-dash"></span>
                Our Location
              </div>
              <h3 className="map-title-text">Visit Our Headquarters</h3>
            </div>
            
            <div className="map-iframe-wrapper">
              <iframe
                title="Jenil Steel Vatva GIDC Ahmedabad Location"
                src="https://maps.google.com/maps?q=Excel%20Plaza,%20Pant%20Nagar,%20Ghatkopar%20East,%20Mumbai,%20Maharashtra%20400075&t=&z=15&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    );
  }

  export default Contact;