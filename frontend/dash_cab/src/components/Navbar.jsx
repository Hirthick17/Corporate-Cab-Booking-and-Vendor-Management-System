import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';



const Navbar = ({ user, onLogout }) => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
      <div className="container px-4">
        {/* Brand/Logo */}
        <Link className="navbar-brand fw-bold text-primary" to="/">
          <i className="fas fa-car me-2"></i>
          DashCab
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded={!isNavCollapsed}
          aria-label="Toggle navigation"
          onClick={handleNavCollapse}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className={`collapse navbar-collapse ${!isNavCollapsed ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link 
                className={`nav-link text-primary ${isActive('/') ? 'active' : ''}`} 
                to="/"
              >
                Home
              </Link>
            </li>
            {user && (
              <>
                {user.role === 'vendor' && (
                  <>
                    <li className="nav-item">
                      <Link 
                        className={`nav-link text-primary ${isActive('/vendor-dashboard') ? 'active' : ''}`} 
                        to="/vendor-dashboard"
                      >
                        Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link
                        className={`nav-link text-primary ${isActive('/vendor-dashboard/all-bookings') ? 'active' : ''}`}
                        to="/vendor-dashboard/all-bookings"
                      >
                        Bookings
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link 
                        className={`nav-link text-primary ${isActive('/vendor-dashboard/live-requests') ? 'active' : ''}`} 
                        to="/vendor-dashboard/live-requests"
                      >
                        Live Requests
                      </Link>
                    </li>
                  </>
                )}
                {user.role === 'company' && (
                  <>
                    <li className="nav-item">
                      <Link 
                        className={`nav-link text-primary ${isActive('/company') ? 'active' : ''}`} 
                        to="/company/all-bookings"
                      >
                        Company Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link 
                        className={`nav-link text-primary ${isActive('/company/emp-book') ? 'active' : ''}`} 
                        to="/company/emp-book"
                      >
                        Employee Booking
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link 
                        className={`nav-link text-primary ${isActive('/company/all-bookings') ? 'active' : ''}`} 
                        to="/company/all-bookings"
                      >
                        All Bookings
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link 
                        className={`nav-link text-primary ${isActive('/company/invoices') ? 'active' : ''}`} 
                        to="/company/invoices"
                      >
                        Invoices
                      </Link>
                    </li>

                  </>
                )}
              </>
            )}
          </ul>

          {/* User Menu */}
          <ul className="navbar-nav">
            {user ? (
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center text-primary"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  <i className="fas fa-user-circle me-2"></i>
                  {user.name || user.email}
                </a>
                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                      <Link className="dropdown-item" to="/profile">
                        <i className="fas fa-user me-2"></i>
                        Profile
                      </Link>
                    </li>
                  <li>
                    <Link className="dropdown-item" to="/settings">
                      <i className="fas fa-cog me-2"></i>
                      Settings
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button 
                      className="dropdown-item text-danger" 
                      onClick={handleLogout}
                    >
                      <i className="fas fa-sign-out-alt me-2"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link text-primary" to="/login">
                    <i className="fas fa-sign-in-alt me-1"></i>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link btn btn-outline-primary btn-sm ms-2 text-primary" to="/signup">
                    <i className="fas fa-user-plus me-1"></i>
                    Sign Up
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;