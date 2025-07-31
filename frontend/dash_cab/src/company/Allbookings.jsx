import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const AllBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('http://localhost:3001/company/employee-bookings', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setBookings(response.data);
      setLoading(false);
    } catch (error) {
      console.error('❌ Error fetching employee bookings:', error);
      if (error.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch bookings.');
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getStatusBadge = (status) => {
    const statusColors = {
      'Pending': 'warning',
      'Accepted': 'info',
      'Completed': 'success',
      'Declined': 'danger',
      'Cancelled': 'secondary'
    };
    return `bg-${statusColors[status] || 'secondary'}`;
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading bookings...</p>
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
    <div className="card shadow">
      <div className="card-header">
        <h4 className="mb-0">📋 Employee Bookings</h4>
      </div>
      <div className="card-body">
        {bookings.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">No bookings found</h5>
            <p className="text-muted">Employee bookings will appear here once created.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Booking ID</th>
                  <th>Guest Name</th>
                  <th>Pickup Location</th>
                  <th>Drop Location</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Vehicle</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => (
                  <tr key={booking.id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="badge bg-secondary">{booking.booking_id}</span>
                    </td>
                    <td>{booking.guest_name}</td>
                    <td>
                      <small className="text-muted">{booking.pickup_location}</small>
                    </td>
                    <td>
                      <small className="text-muted">{booking.drop_location}</small>
                    </td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td>
                      {booking.start_time && booking.end_time ? (
                        <small>
                          {booking.start_time} - {booking.end_time}
                        </small>
                      ) : (
                        <span className="text-muted">N/A</span>
                      )}
                    </td>
                    <td>
                      <span className="badge bg-info">{booking.vehicle}</span>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadge(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllBookings;
