import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const CompanyDashboard = () => {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    declined: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookingStats = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('http://localhost:3001/company/booking-stats', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setStats(response.data);
      setLoading(false);
    } catch (err) {
      console.error("❌ Failed to fetch stats:", err);
      if (err.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch dashboard stats.');
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookingStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        {error}
      </div>
    );
  }

  return (
    <div className="container-fluid px-4">
      <div className="text-center mb-5">
        <h2 className="text-primary fw-bold">
          <i className="fas fa-tachometer-alt me-2"></i>
          Company Dashboard
        </h2>
      </div>
      
      {/* Stats Cards */}
      <div className="row g-4 mb-5">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center">
                <div className="flex-shrink-0 me-3">
                  <div className="p-3 bg-primary bg-opacity-10 rounded-circle">
                    <i className="fas fa-cube fa-2x text-primary"></i>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h6 className="text-muted mb-1">Total Bookings</h6>
                  <h2 className="mb-0 text-primary fw-bold">{stats.total}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center">
                <div className="flex-shrink-0 me-3">
                  <div className="p-3 bg-success bg-opacity-10 rounded-circle">
                    <i className="fas fa-check-circle fa-2x text-success"></i>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h6 className="text-muted mb-1">Completed Rides</h6>
                  <h2 className="mb-0 text-success fw-bold">{stats.completed}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center">
                <div className="flex-shrink-0 me-3">
                  <div className="p-3 bg-warning bg-opacity-10 rounded-circle">
                    <i className="fas fa-clock fa-2x text-warning"></i>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h6 className="text-muted mb-1">Pending</h6>
                  <h2 className="mb-0 text-warning fw-bold">{stats.pending}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body p-4">
              <div className="d-flex align-items-center">
                <div className="flex-shrink-0 me-3">
                  <div className="p-3 bg-danger bg-opacity-10 rounded-circle">
                    <i className="fas fa-times-circle fa-2x text-danger"></i>
                  </div>
                </div>
                <div className="flex-grow-1">
                  <h6 className="text-muted mb-1">Declined</h6>
                  <h2 className="mb-0 text-danger fw-bold">{stats.declined}</h2>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <h5 className="card-title text-center mb-4">Quick Actions</h5>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="p-4 rounded-3 bg-light text-center h-100">
                <div className="d-inline-block p-3 bg-primary bg-opacity-10 rounded-circle mb-3">
                  <i className="fas fa-car-side fa-2x text-primary"></i>
                </div>
                <h5 className="fw-bold mb-2">Book a Cab</h5>
                <p className="text-muted mb-4">Schedule employee trips</p>
                <Link to="/company/emp-book" className="btn btn-primary px-4">
                  Book Now
                </Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 rounded-3 bg-light text-center h-100">
                <div className="d-inline-block p-3 bg-primary bg-opacity-10 rounded-circle mb-3">
                  <i className="fas fa-list-alt fa-2x text-primary"></i>
                </div>
                <h5 className="fw-bold mb-2">View Bookings</h5>
                <p className="text-muted mb-4">Track all employee bookings</p>
                <Link to="/company/all-bookings" className="btn btn-primary px-4">
                  View All
                </Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4 rounded-3 bg-light text-center h-100">
                <div className="d-inline-block p-3 bg-primary bg-opacity-10 rounded-circle mb-3">
                  <i className="fas fa-file-invoice-dollar fa-2x text-primary"></i>
                </div>
                <h5 className="fw-bold mb-2">Invoices</h5>
                <p className="text-muted mb-4">Manage billing and invoices</p>
                <Link to="/company/invoices" className="btn btn-primary px-4">
                  View Invoices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
