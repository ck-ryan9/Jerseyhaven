// src/components/Navbar.js
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-logo">✦ HomeDecor</Link>

      <div className="nav-links">
  <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
  <Link to="/livingroom" className={`nav-link ${isActive('/livingroom') ? 'active' : ''}`}>Living Room</Link>
  <Link to="/diningroom" className={`nav-link ${isActive('/diningroom') ? 'active' : ''}`}>Dining Room</Link>
  <Link to="/kitchen" className={`nav-link ${isActive('/kitchen') ? 'active' : ''}`}>Kitchen</Link>
  <Link to="/bedroom" className={`nav-link ${isActive('/bedroom') ? 'active' : ''}`}>Bedroom</Link>
  <Link to="/outdoor" className={`nav-link ${isActive('/outdoor') ? 'active' : ''}`}>Outdoor</Link>
  <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About Us</Link>
</div>

      <div className="nav-actions">
        <Link to="/signin" className="nav-btn signin">Sign In</Link>
        <Link to="/signup" className="nav-btn signup">Sign Up</Link>

      </div>
    </nav>
  );
}

export default Navbar;