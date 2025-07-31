import React, { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";

function AllBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get("http://localhost:3001/bookings", {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setBookings(response.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching bookings:", err);
      if (err.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch bookings.');
      }
      setLoading(false);
    }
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
        <h4 className="mb-0">📋 All Bookings</h4>
      </div>
      <div className="card-body">
        {bookings.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">No bookings found</h5>
            <p className="text-muted">Bookings will appear here once created.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Mobile</th>
                  <th>Email</th>
                  <th>Pickup</th>
                  <th>Drop</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Vehicle</th>
                  <th>Driver</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking, index) => (
                  <tr key={booking.id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="badge bg-secondary">{booking.booking_id}</span>
                    </td>
                    <td>{booking.customer_name}</td>
                    <td>{booking.mobile_number || 'N/A'}</td>
                    <td>{booking.email || 'N/A'}</td>
                    <td>
                      <small className="text-muted">{booking.pickup_location}</small>
                    </td>
                    <td>
                      <small className="text-muted">{booking.drop_location}</small>
                    </td>
                    <td>{new Date(booking.date).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge ${
                        booking.status === 'Pending' ? 'bg-warning' :
                        booking.status === 'Accepted' ? 'bg-info' :
                        booking.status === 'Completed' ? 'bg-success' :
                        booking.status === 'Declined' ? 'bg-danger' : 'bg-secondary'
                      }`}>
                        {booking.status}
                      </span>
                    </td>
                    <td>{booking.vehicle || "—"}</td>
                    <td>{booking.driver_name || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AllBookings;
