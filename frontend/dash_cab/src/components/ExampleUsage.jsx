import React, { useState } from 'react';
import { Layout, Navbar, Header, Sidebar } from './index';
import './styles.css';

// Example Dashboard Component using Layout
const ExampleDashboard = () => {
  const [user, setUser] = useState({
    id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    role: 'vendor' // or 'company'
  });

  const handleLogout = () => {
    setUser(null);
    // Add your logout logic here
  };

  const headerActions = [
    {
      label: 'Add New',
      icon: 'fas fa-plus',
      variant: 'btn-primary',
      onClick: () => console.log('Add new clicked')
    },
    {
      label: 'Export',
      icon: 'fas fa-download',
      variant: 'btn-outline-secondary',
      onClick: () => console.log('Export clicked')
    }
  ];

  const breadcrumbs = [
    { label: 'Dashboard', path: '/vendor-dashboard', active: false },
    { label: 'All Bookings', path: '/vendor-dashboard/all-bookings', active: true }
  ];

  return (
    <Layout
      user={user}
      onLogout={handleLogout}
      title="All Bookings"
      subtitle="Manage and track all your cab bookings"
      breadcrumbs={breadcrumbs}
      actions={headerActions}
    >
      {/* Your page content goes here */}
      <div className="row">
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Total Bookings</h5>
              <h2 className="text-primary">1,234</h2>
              <p className="text-muted mb-0">+12% from last month</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Active Bookings</h5>
              <h2 className="text-success">89</h2>
              <p className="text-muted mb-0">Currently active</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Revenue</h5>
              <h2 className="text-info">$45,678</h2>
              <p className="text-muted mb-0">This month</p>
            </div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Drivers</h5>
              <h2 className="text-warning">23</h2>
              <p className="text-muted mb-0">Available drivers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="card-title mb-0">Recent Bookings</h5>
            </div>
            <div className="card-body">
              <p>Your booking table content goes here...</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

// Example of using individual components
const ExampleIndividualComponents = () => {
  const [user, setUser] = useState({
    name: 'Jane Smith',
    email: 'jane@example.com',
    role: 'company'
  });

  return (
    <div>
      {/* Using Navbar separately */}
      <Navbar user={user} onLogout={() => setUser(null)} />
      
      <div className="d-flex">
        {/* Using Sidebar separately */}
        <Sidebar user={user} onLogout={() => setUser(null)} />
        
        <div className="flex-grow-1" style={{ marginLeft: '250px' }}>
          {/* Using Header separately */}
          <Header 
            title="Company Dashboard"
            subtitle="Manage your company's cab bookings"
            actions={[
              {
                label: 'New Booking',
                icon: 'fas fa-plus',
                variant: 'btn-primary',
                onClick: () => console.log('New booking')
              }
            ]}
          />
          
          {/* Page content */}
          <div className="container-fluid p-4">
            <h2>Your content here</h2>
          </div>
        </div>
      </div>
    </div>
  );
};

// Example for public pages (no sidebar)
const ExamplePublicPage = () => {
  return (
    <Layout
      showSidebar={false}
      title="Welcome to DashCab"
      subtitle="Your trusted cab booking platform"
    >
      <div className="text-center">
        <h1>Welcome to DashCab</h1>
        <p className="lead">Your trusted cab booking platform</p>
        <div className="mt-4">
          <button className="btn btn-primary btn-lg me-3">
            Get Started
          </button>
          <button className="btn btn-outline-primary btn-lg">
            Learn More
          </button>
        </div>
      </div>
    </Layout>
  );
};

export { ExampleDashboard, ExampleIndividualComponents, ExamplePublicPage }; 