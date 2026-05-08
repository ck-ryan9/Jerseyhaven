import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = ({ cart = [] }) => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  // Total cart items count
  const totalItems = cart ? cart.reduce((sum, item) => sum + item.quantity, 0) : 0;

  return (
    <nav className="navbar">

      {/* Logo */}
      <Link to="/" className="nav-logo">✦ LuxeInteriors</Link>

      {/* Nav Links */}
      <div className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/') ? 'active' : ''}`}>Home</Link>
        <Link to="/Livingroom" className={`nav-link ${isActive('/Livingroom') ? 'active' : ''}`}>Living Room</Link>
        <Link to="/Diningroom" className={`nav-link ${isActive('/Diningroom') ? 'active' : ''}`}>Dining Room</Link>
        <Link to="/kitchen" className={`nav-link ${isActive('/kitchen') ? 'active' : ''}`}>Kitchen</Link>
        <Link to="/bedroom" className={`nav-link ${isActive('/bedroom') ? 'active' : ''}`}>Bedroom</Link>
        <Link to="/Outdoor" className={`nav-link ${isActive('/Outdoor') ? 'active' : ''}`}>Outdoor</Link>
        <Link to="/about" className={`nav-link ${isActive('/about') ? 'active' : ''}`}>About Us</Link>
      </div>

      {/* Right Side Actions */}
      <div className="nav-actions">

        {/* Cart Icon */}
        <Link to="/cart" className="cart-nav-btn">
          🛒
          {totalItems > 0 && (
            <span className="cart-count">{totalItems}</span>
          )}
        </Link>

        <div className="nav-divider"></div>

        <Link
          to="/signin"
          className={`nav-btn signin ${isActive('/signin') ? 'active' : ''}`}>
          Sign In
        </Link>
        <Link
          to="/signup"
          className={`nav-btn signup ${isActive('/signup') ? 'active' : ''}`}>
          Sign Up
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;