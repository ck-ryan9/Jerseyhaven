import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <p className="footer-logo">Lumière Interiors</p>
          <p className="footer-tagline">Crafting spaces of distinction</p>
        </div>
        <div className="footer-award">Est. 2010 &nbsp;·&nbsp; Award-winning Design</div>
      </div>

      <hr className="footer-divider-gold" />

      <div className="footer-grid">
        <div>
          <p className="footer-col-title">Studio</p>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Services</p>
          <ul className="footer-links">
            <li><a href="#">Residential Design</a></li>
            <li><a href="#">Commercial Spaces</a></li>
            <li><a href="#">Furniture Curation</a></li>
            <li><a href="#">Renovation</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Client</p>
          <ul className="footer-links">
            <li><Link to="/signin">Sign In</Link></li>
            <li><Link to="/signup">Create Account</Link></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Contact</p>
          <ul className="footer-links">
            <li><a href="mailto:hello@lumiere.co.ke">hello@lumiere.co.ke</a></li>
            <li><a href="tel:+254794366928">+254 794 366 928</a></li>
            <li><span>Nairobi, Kenya</span></li>
            <li><a href="#">Book a Consultation</a></li>
          </ul>
        </div>

        <div>
          <p className="footer-col-title">Follow</p>
          <div className="footer-social">
            <a href="#" aria-label="Instagram"><i className="ti ti-brand-instagram"></i></a>
            <a href="#" aria-label="Pinterest"><i className="ti ti-brand-pinterest"></i></a>
            <a href="#" aria-label="LinkedIn"><i className="ti ti-brand-linkedin"></i></a>
            <a href="#" aria-label="Facebook"><i className="ti ti-brand-facebook"></i></a>
          </div>
        </div>
      </div>

      <hr className="footer-bottom-divider" />

      <div className="footer-bottom">
        <p className="footer-copy">© 2026 Lumière Interiors. All rights reserved.</p>
        <div className="footer-bottom-links">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;