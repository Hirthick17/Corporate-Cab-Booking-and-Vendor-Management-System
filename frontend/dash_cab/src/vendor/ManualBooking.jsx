import React, { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function ManualBooking() {
  const [formData, setFormData] = useState({
    customer_name: '',
    pickup_location: '',
    drop_location: '',
    date: '',
    start_time: '',
    end_time: '',
    email: '',
    mobile: '',
    vehicle: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage('');
    
    // Get JWT token from localStorage
    const token = localStorage.getItem('token');
    
    if (!token) {
      setMessage('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('http://localhost:3001/vendor-dashboard/manual-bookings', formData, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      console.log("✅ Booking Successful", response.data);
      setMessage('✅ Booking successful!');
      
      // Reset form
      setFormData({
        customer_name: '',
        pickup_location: '',
        drop_location: '',
        date: '',
        start_time: '',
        end_time: '',
        email: '',
        mobile: '',
        vehicle: ''
      });
    } catch (err) {
      console.error("❌ Booking Failed:", err);
      if (err.response?.status === 401) {
        setMessage('❌ Please login again.');
      } else {
        setMessage('❌ Booking failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow">
      <div className="card-header">
        <h4 className="mb-0">📝 Manual Booking Form</h4>
      </div>
      <div className="card-body">
        {message && (
          <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Customer Name *</label>
                <input
                  type="text"
                  name="customer_name"
                  value={formData.customer_name}
                  onChange={handleChange}
                  className="form-control"
                  required
                  placeholder="Enter customer name"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Vehicle Type *</label>
                <select
                  name="vehicle"
                  value={formData.vehicle}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Select vehicle type</option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Van">Van</option>
                  <option value="Electric">Electric</option>
                  <option value="Luxury Sedan">Luxury Sedan</option>
                  <option value="Luxury SUV">Luxury SUV</option>
                  <option value="Mini Bus">Mini Bus</option>
                </select>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control"
                  required
                  placeholder="Enter email address"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="mb-3">
                <label className="form-label">Mobile *</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="form-control"
                  required
                  placeholder="Enter mobile number"
                />
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Pickup Location *</label>
            <input
              type="text"
              name="pickup_location"
              value={formData.pickup_location}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="Enter pickup location"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Drop Location *</label>
            <input
              type="text"
              name="drop_location"
              value={formData.drop_location}
              onChange={handleChange}
              className="form-control"
              required
              placeholder="Enter drop location"
            />
          </div>

          <div className="row">
            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label">Date *</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="form-control"
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label">Start Time *</label>
                <input
                  type="time"
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>
            <div className="col-md-4">
              <div className="mb-3">
                <label className="form-label">End Time *</label>
                <input
                  type="time"
                  name="end_time"
                  value={formData.end_time}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
            </div>
          </div>

          <div className="text-center">
            <button 
              type="submit" 
              className="btn btn-success btn-lg"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Submitting...
                </>
              ) : (
                'Submit Booking'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ManualBooking;
