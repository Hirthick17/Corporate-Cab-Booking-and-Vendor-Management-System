import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import Header from './Header';

const Layout = ({ 
  children, 
  user, 
  onLogout, 
  title, 
  subtitle, 
  breadcrumbs, 
  actions,
  showSidebar = true,
  showHeader = true 
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="layout-wrapper">
      {/* Navbar */}
      <Navbar user={user} onLogout={onLogout} />

      <div className="d-flex">
        {/* Sidebar */}
        {showSidebar && user && (
          <Sidebar 
            user={user} 
            onLogout={onLogout}
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={toggleSidebar}
          />
        )}

        {/* Main Content */}
        <div 
          className="flex-grow-1 main-content"
          style={{ 
            marginLeft: showSidebar && user ? (sidebarCollapsed ? '60px' : '250px') : '0',
            transition: 'margin-left 0.3s ease'
          }}
        >
          {/* Header */}
          {showHeader && (
            <Header 
              title={title}
              subtitle={subtitle}
              breadcrumbs={breadcrumbs}
              actions={actions}
            />
          )}

          {/* Page Content */}
          <div className="container-fluid p-4">
            {children}
          </div>
        </div>
      </div>

      {/* Sidebar Toggle Button (Mobile) */}
      {showSidebar && user && (
        <button
          className="btn btn-primary position-fixed"
          style={{
            bottom: '20px',
            right: '20px',
            zIndex: 1000,
            borderRadius: '50%',
            width: '50px',
            height: '50px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
          onClick={toggleSidebar}
        >
          <i className={`fas fa-${sidebarCollapsed ? 'bars' : 'times'}`}></i>
        </button>
      )}
    </div>
  );
};

export default Layout; 