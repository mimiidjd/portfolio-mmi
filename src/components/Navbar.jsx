import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className="navbar-wrapper">
      <div className="container navbar-container">
        <div className="navbar-logo">
          <Link to="/">MMI<span>riame</span></Link>
        </div>
        <nav className="navbar-links">
          <Link to="/" className={isHome ? "active" : ""}>Portfolio</Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
