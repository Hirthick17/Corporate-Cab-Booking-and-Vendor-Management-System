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
    <div>
      <h2 className="text-primary mb-4">📊 Company Dashboard</h2>
      
      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-white bg-primary mb-3">
            <div className="card-body text-center">
              <h5 className="card-title">📦 Total Bookings</h5>
              <h3>{stats.total}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-success mb-3">
            <div className="card-body text-center">
              <h5 className="card-title">✅ Completed Rides</h5>
              <h3>{stats.completed}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-dark bg-warning mb-3">
            <div className="card-body text-center">
              <h5 className="card-title">🕒 Pending</h5>
              <h3>{stats.pending}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-white bg-danger mb-3">
            <div className="card-body text-center">
              <h5 className="card-title">❌ Declined</h5>
              <h3>{stats.declined}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Welcome Message */}
      <div className="card shadow">
        <div className="card-body">
          <h5 className="card-title">Welcome to Your Company Dashboard</h5>
          <p className="card-text">
            Manage your company's cab bookings, track employee trips, and view invoices all in one place.
          </p>
          <div className="row mt-3">
            <div className="col-md-4">
              <div className="text-center">
                <h6>🚖 Book a Cab</h6>
                <p className="text-muted">Schedule employee trips</p>
                <Link to="/company/emp-book" className="btn btn-primary btn-sm">
                  Book Now
                </Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center">
                <h6>📋 View Bookings</h6>
                <p className="text-muted">Track all employee bookings</p>
                <Link to="/company/all-bookings" className="btn btn-info btn-sm">
                  View All
                </Link>
              </div>
            </div>
            <div className="col-md-4">
              <div className="text-center">
                <h6>🧾 Invoices</h6>
                <p className="text-muted">Manage billing and invoices</p>
                <Link to="/company/invoices" className="btn btn-success btn-sm">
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
