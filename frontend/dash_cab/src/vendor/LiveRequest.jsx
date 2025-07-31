import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function LiveRequest() {
  const [bookings, setBookings] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedDriver, setSelectedDriver] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const headers = {
        'Authorization': `Bearer ${token}`
      };

      // Fetch pending bookings
      const bookingsResponse = await axios.get('http://localhost:3001/live-requests', { headers });
      setBookings(bookingsResponse.data);

      // Fetch drivers
      const driversResponse = await axios.get('http://localhost:3001/drivers', { headers });
      setDrivers(driversResponse.data);

      // Fetch vehicles
      const vehiclesResponse = await axios.get('http://localhost:3001/vehicles', { headers });
      setVehicles(vehiclesResponse.data);

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      if (error.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch data.');
      }
      setLoading(false);
    }
  };

  const handleAcceptBooking = async () => {
    if (!selectedDriver || !selectedVehicle) {
      alert('Please select both driver and vehicle');
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      await axios.put(`http://localhost:3001/bookings/${selectedBooking.booking_id}/accept`, {
        driver_id: selectedDriver,
        vehicle_id: selectedVehicle
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      alert("✅ Booking Accepted");
      setSelectedBooking(null);
      setSelectedDriver('');
      setSelectedVehicle('');
      fetchData(); // Refresh bookings
    } catch (error) {
      console.error("Accept failed:", error);
      if (error.response?.status === 401) {
        alert("❌ Please login again.");
      } else {
        alert("❌ Failed to accept booking");
      }
    }
  };

  const handleDeclineBooking = async (booking_id) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      await axios.put(`http://localhost:3001/bookings/${booking_id}/decline`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      alert('❌ Booking Declined');
      setSelectedBooking(null);
      fetchData();
    } catch (error) {
      console.error('Decline failed:', error);
      if (error.response?.status === 401) {
        alert('❌ Please login again.');
      } else {
        alert('Failed to decline booking');
      }
    }
  };

  const handlePushToOpenMarket = async (booking_id) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      await axios.post(`http://localhost:3001/push-to-open-market/${booking_id}`, {}, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      alert('📤 Booking pushed to Open Market');
      setSelectedBooking(null);
      fetchData();
    } catch (error) {
      console.error('Push failed:', error);
      if (error.response?.status === 401) {
        alert('❌ Please login again.');
      } else {
        alert('Failed to push booking to open market');
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading live requests...</p>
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
        <h4 className="mb-0">🚖 Live Requests</h4>
      </div>
      <div className="card-body">
        {bookings.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">No pending bookings</h5>
            <p className="text-muted">New booking requests will appear here when available.</p>
          </div>
        ) : (
          <div className="row">
            {bookings.map((booking) => (
              <div key={booking.booking_id} className="col-md-6 mb-3">
                <div className="card border-primary">
                  <div className="card-header bg-primary text-white">
                    <h6 className="mb-0">Booking #{booking.booking_id}</h6>
                  </div>
                  <div className="card-body">
                    <div className="mb-2">
                      <strong>Customer:</strong> {booking.customer_name}
                    </div>
                    <div className="mb-2">
                      <strong>Contact:</strong> {booking.mobile_number || 'N/A'}
                    </div>
                    <div className="mb-2">
                      <strong>Route:</strong><br/>
                      <small className="text-muted">
                        📍 {booking.pickup_location}<br/>
                        🎯 {booking.drop_location}
                      </small>
                    </div>
                    <div className="mb-2">
                      <strong>Date:</strong> {new Date(booking.date).toLocaleDateString()}
                    </div>
                    <div className="mb-2">
                      <strong>Time:</strong> {booking.start_time} - {booking.end_time}
                    </div>
                    <div className="mb-3">
                      <strong>Vehicle:</strong> {booking.vehicle}
                    </div>
                    
                    <div className="d-flex gap-2">
                      <button 
                        className="btn btn-success btn-sm" 
                        onClick={() => setSelectedBooking(booking)}
                      >
                        Accept
                      </button>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => handleDeclineBooking(booking.booking_id)}
                      >
                        Decline
                      </button>
                      <button 
                        className="btn btn-warning btn-sm" 
                        onClick={() => handlePushToOpenMarket(booking.booking_id)}
                      >
                        Push to Market
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedBooking && (
          <div className="card border-success mt-4">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">Assign Driver & Vehicle</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Driver *</label>
                    <select 
                      className="form-select" 
                      value={selectedDriver} 
                      onChange={(e) => setSelectedDriver(e.target.value)}
                    >
                      <option value="">Select Driver</option>
                      {drivers.map(driver => (
                        <option key={driver.driver_id} value={driver.driver_id}>
                          {driver.driver_name} ({driver.employee_id})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Vehicle *</label>
                    <select 
                      className="form-select" 
                      value={selectedVehicle} 
                      onChange={(e) => setSelectedVehicle(e.target.value)}
                    >
                      <option value="">Select Vehicle</option>
                      {vehicles.map(vehicle => (
                        <option key={vehicle.vehicle_id} value={vehicle.vehicle_id}>
                          {vehicle.vehicle_type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="d-flex gap-2">
                <button 
                  className="btn btn-primary" 
                  onClick={handleAcceptBooking}
                  disabled={!selectedDriver || !selectedVehicle}
                >
                  Confirm Assignment
                </button>
                <button 
                  className="btn btn-danger" 
                  onClick={() => handleDeclineBooking(selectedBooking.booking_id)}
                >
                  Decline
                </button>
                <button 
                  className="btn btn-warning" 
                  onClick={() => handlePushToOpenMarket(selectedBooking.booking_id)}
                >
                  Push to Market
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setSelectedBooking(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default LiveRequest;
