import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const Sidebar = ({ user, onLogout, isCollapsed = false, onToggleCollapse }) => {
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    navigate('/login');
  };

  const isActive = (path) => {
    return location.pathname  === path || location.pathname.startsWith(path + '/');
  };

  const toggleSubmenu = (menuId) => {
    setActiveSubmenu(activeSubmenu === menuId ? null : menuId);
  };

  // Vendor menu items
  const vendorMenuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fas fa-tachometer-alt',
      path: '/vendor-dashboard',
      badge: null
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: 'fas fa-calendar-check',
      path: '/vendor-dashboard/all-bookings',
      badge: null
    },
    {
      id: 'live-requests',
      label: 'Live Requests',
      icon: 'fas fa-bell',
      path: '/vendor-dashboard/live-requests',
      badge: { text: '5', variant: 'danger' }
    },
    {
      id: 'management',
      label: 'Management',
      icon: 'fas fa-cogs',
      submenu: [
        {
          id: 'drivers',
          label: 'Drivers',
          icon: 'fas fa-users',
          path: '/vendor-dashboard/drivers'
        },
        {
          id: 'vehicles',
          label: 'Vehicles',
          icon: 'fas fa-car',
          path: '/vendor-dashboard/vehicles'
        }
      ]
    },
    {
      id: 'operations',
      label: 'Operations',
      icon: 'fas fa-tasks',
      submenu: [
        {
          id: 'manual-booking',
          label: 'Manual Booking',
          icon: 'fas fa-plus-circle',
          path: '/vendor-dashboard/manual-booking'
        },
        {
          id: 'open-market',
          label: 'Open Market',
          icon: 'fas fa-store',
          path: '/vendor-dashboard/open-market'
        }
      ]
    },
    {
      id: 'finance',
      label: 'Finance',
      icon: 'fas fa-dollar-sign',
      path: '/vendor-dashboard/invoices',
      badge: null
    }
  ];

  // Company menu items
  const companyMenuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: 'fas fa-tachometer-alt',
      path: '/company',
      badge: null
    },
    {
      id: 'booking',
      label: 'Employee Booking',
      icon: 'fas fa-calendar-plus',
      path: '/company/emp-book',
      badge: null
    },
    {
      id: 'bookings',
      label: 'All Bookings',
      icon: 'fas fa-list',
      path: '/company/all-bookings',
      badge: null
    },
    {
      id: 'invoices',
      label: 'Invoices',
      icon: 'fas fa-file-invoice',
      path: '/company/invoices',
      badge: null
    }
  ];

  const menuItems = user?.role === 'vendor' ? vendorMenuItems : companyMenuItems;

  const renderMenuItem = (item) => {
    const isItemActive = isActive(item.path);
    
    return (
      <li key={item.id} className="nav-item">
        {item.submenu ? (
          // Menu item with submenu
          <div>
            <a
              className={`nav-link d-flex align-items-center justify-content-between bg-color-blue ${
                activeSubmenu === item.id ? 'active' : ''
              }`}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                toggleSubmenu(item.id);
              }}
            >
              <span className="d-flex align-items-center">
                <i className={`${item.icon} me-2`}></i>
                {!isCollapsed && <span>{item.label}</span>}
              </span>
              {!isCollapsed && (
                <i className={`fas fa-chevron-${activeSubmenu === item.id ? 'up' : 'down'} small`}></i>
              )}
            </a>
            {/* Show submenu by default (so features are visible without an extra click) */}
            {!isCollapsed && (
              <ul className="nav flex-column ms-3">
                {item.submenu.map((subItem) => (
                  <li key={subItem.id} className="nav-item">
                    <Link
                      className={`nav-link py-1 ${isActive(subItem.path) ? 'active' : ''}`}
                      to={subItem.path}
                    >
                      <i className={`${subItem.icon} me-2`}></i>
                      {subItem.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          // Regular menu item
          <Link
            className={`nav-link d-flex align-items-center justify-content-between ${
              isItemActive ? 'active' : ''
            }`}
            to={item.path}
          >
            <span className="d-flex align-items-center">
              <i className={`${item.icon} me-2`}></i>
              {!isCollapsed && <span>{item.label}</span>}
            </span>
            {!isCollapsed && item.badge && (
              <span className={`badge ${item.badge.variant || 'bg-secondary'} rounded-pill`}>
                {item.badge.text}
              </span>
            )}
          </Link>
        )}
      </li>
    );
  };

  return (
    <div className={`sidebar bg-white border-end ${isCollapsed ? 'collapsed' : ''}`} 
         style={{ 
           width: isCollapsed ? '60px' : '250px', 
           minHeight: '100vh',
           transition: 'all 0.3s ease'
         }}>
      
      {/* User Profile Section */}
      {user && (
        <div className="p-3 border-bottom">
          <div className="d-flex align-items-center">
            <div className="flex-shrink-0">
              <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" 
                   style={{ width: '40px', height: '40px' }}>
                <i className="fas fa-user text-white"></i>
              </div>
            </div>
            {!isCollapsed && (
              <div className="flex-grow-1 ms-3">
                <div className="fw-bold small">{user.name || user.email}</div>
                <div className="text-muted small text-capitalize">{user.role}</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Navigation Menu */}
      <nav className="py-3">
        <ul className="nav flex-column">
          {menuItems.map(renderMenuItem)}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto p-3 border-top">
        {!isCollapsed && (
          <div className="d-grid gap-2">
            <button
              className="btn btn-outline-primary btn-sm"
              onClick={() => navigate('/profile')}
            >
              <i className="fas fa-user me-2"></i>
              Profile
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleLogout}
            >
              <i className="fas fa-sign-out-alt me-2"></i>
              Logout
            </button>
          </div>
        )}
        {isCollapsed && (
          <div className="d-flex flex-column align-items-center gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => navigate('/profile')}
              title="Profile"
            >
              <i className="fas fa-user"></i>
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleLogout}
              title="Logout"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar; 