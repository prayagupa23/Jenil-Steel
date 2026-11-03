import "./Footer.css";
import logo from '../assets/logo/logo2.png';

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-beam"></div>

      <div className="footer-watermark">
        TRUST.
      </div>

      <div className="footer-container">

        <div className="footer-brand">
           <img
                src={logo}
                alt="Jenil Steel"
                className="footer-logo"
                loading="lazy"
                decoding="async"
            />

          <p>
            Trust. Reliability. Commitment.
          </p>
        </div>

        <div className="footer-column">
          <h3>Quick Links</h3>

          <a href="/about">About Us</a>
          <a href="/products">Products</a>
          <a href="/services">Services</a>
          <a href="/reach">Our Reach</a>
          <a href="/csr">CSR</a>
          <a href="/contact">Contact</a>
        </div>

        <div className="footer-column">
          <h3>Products</h3>

          <a href="/products">Wire Rods</a>
          <a href="/products">TMT Bars</a>
          <a href="/products">Angles</a>
          <a href="/products">Billets</a>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>

          <p>9321110511</p>
          <p>sales@jenilsteel.com</p>
          <p>Excel Plaza, Pant Nagar, Ghatkopar East, Mumbai, Maharashtra 400075</p>
        </div>

      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} Jenil Steel Pvt. Ltd. All rights reserved.
        </span>
      </div>

    </footer>
  );
}

export default Footer;