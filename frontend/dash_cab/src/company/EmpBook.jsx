// src/pages/company/EmpBook.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const EmpBook = () => {
  const [formData, setFormData] = useState({
    guestName: '',
    pickupLocation: '',
    dropLocation: '',
    pickupDateTime: '',
    vehicleType: '',
  });

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setErrorMsg('');
  setSuccessMsg('');

  // Map frontend fields to backend fields
  const payload = {
    guest_name: formData.guestName,
    pickup_location: formData.pickupLocation,
    drop_location: formData.dropLocation,
    date: formData.pickupDateTime.split('T')[0], // Extract date
    start_time: formData.pickupDateTime.split('T')[1], // Extract time
    end_time: '', // Add end_time if you have it in your form
    vehicle: formData.vehicleType,
    // Add email, mobile_number if needed
  };

  try {
    const response = await axios.post('/company/emp-book', payload);
    if (response.status === 200 || response.status === 201) {
      setSuccessMsg('Booking submitted successfully!');
      setTimeout(() => navigate('/company/dashboard'), 1500);
    }
  } catch (error) {
    console.error(error);
    setErrorMsg('❌ Failed to submit booking. Please try again.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h4 className="card-title text-primary mb-4">
                <i className="fas fa-taxi me-2"></i>
                Employee Booking Form
              </h4>
              
              {errorMsg && <div className="alert alert-danger">{errorMsg}</div>}
              {successMsg && <div className="alert alert-success">{successMsg}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Guest Name</label>
                  <input
                    type="text"
                    name="guestName"
                    value={formData.guestName}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Pickup Location</label>
                  <input
                    type="text"
                    name="pickupLocation"
                    value={formData.pickupLocation}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Drop Location</label>
                  <input
                    type="text"
                    name="dropLocation"
                    value={formData.dropLocation}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Pickup Date & Time</label>
                  <input
                    type="datetime-local"
                    name="pickupDateTime"
                    value={formData.pickupDateTime}
                    onChange={handleChange}
                    className="form-control"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label">Vehicle Type</label>
                  <select
                    name="vehicleType"
                    value={formData.vehicleType}
                    onChange={handleChange}
                    className="form-select"
                    required
                  >
                    <option value="">-- Select Vehicle --</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Mini">Mini</option>
                    <option value="Van">Van</option>
                  </select>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary"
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
        </div>
      </div>
    </div>
  );
};

export default EmpBook;
