import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from './components';
import './components/styles.css';

// Import existing components
import Login from './login';
import Signup from './signup';
import VendorDashboard from './vendor/VendorDashboard';
import CompanyDashboard from './company/CompanyDashboard';
import EmpBook from './company/EmpBook';
import EmpInvoices from './company/EmpInvoices';
import AllBookings from './company/Allbookings';

// Vendor Feature Pages
import LiveRequest from './vendor/LiveRequest';
import Bookings from './vendor/AllBookings';
import Drivers from './vendor/Drivers';
import Vehicles from './vendor/Vehicles';
import ManualBooking from './vendor/ManualBooking';
import OpenMarket from './vendor/OpenMarket';
import Invoices from './vendor/Invoices';
import Homepage from './Homepage';

function App() {
  const [user, setUser] = useState(null);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  // Get user from localStorage if available
  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={
        <Layout showSidebar={false} showHeader={false}>
          <Homepage />
        </Layout>
      } />
      
      <Route path="/login" element={
        <Layout showSidebar={false} showHeader={false}>
          <Login onLogin={(userData) => setUser(userData)} />
        </Layout>
      } />
      
      <Route path="/signup" element={
        <Layout showSidebar={false} showHeader={false}>
          <Signup />
        </Layout>
      } />

      {/* Vendor Dashboard Routes */}
      <Route path="/vendor-dashboard" element={
        <Layout 
          user={user} 
          onLogout={handleLogout}
          title="Vendor Dashboard"
          subtitle="Manage your cab services"
        >
          <VendorDashboard />
        </Layout>
      }>
        <Route index element={<Bookings />} />
        <Route path="all-bookings" element={<Bookings />} />
        <Route path="live-requests" element={<LiveRequest />} />
        <Route path="drivers" element={<Drivers />} />
        <Route path="vehicles" element={<Vehicles />} />
        <Route path="manual-booking" element={<ManualBooking />} />
        <Route path="open-market" element={<OpenMarket />} />
        <Route path="invoices" element={<Invoices />} />
      </Route>

      {/* Company Dashboard Routes */}
      <Route path="/company" element={
        <Layout 
          user={user} 
          onLogout={handleLogout}
          title="Company Dashboard"
          subtitle="Manage your company's cab bookings"
        >
          <CompanyDashboard />
        </Layout>
      } />
      
      <Route path="/company/emp-book" element={
        <Layout 
          user={user} 
          onLogout={handleLogout}
          title="Employee Booking"
          subtitle="Book cabs for your employees"
        >
          <EmpBook />
        </Layout>
      } />
      
      <Route path="/company/all-bookings" element={
        <Layout 
          user={user} 
          onLogout={handleLogout}
          title="All Bookings"
          subtitle="View all employee bookings"
        >
          <AllBookings />
        </Layout>
      } />
      
      <Route path="/company/invoices" element={
        <Layout 
          user={user} 
          onLogout={handleLogout}
          title="Invoices"
          subtitle="Manage billing and invoices"
        >
          <EmpInvoices />
        </Layout>
      } />
    </Routes>
  );
}

export default App;
