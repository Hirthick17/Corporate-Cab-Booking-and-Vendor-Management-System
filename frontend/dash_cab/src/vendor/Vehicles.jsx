import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    vehicle_type: '',
    no_of_vehicles: '',
    availability: true,
  });
  const [editingVehicleId, setEditingVehicleId] = useState(null);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('http://localhost:3001/vehicles', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setVehicles(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching vehicles:', err);
      if (err.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch vehicles.');
      }
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ 
      ...form, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      if (editingVehicleId) {
        await axios.put(`http://localhost:3001/vehicles/${editingVehicleId}`, form, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        alert('✅ Vehicle updated successfully!');
      } else {
        await axios.post('http://localhost:3001/vehicles', form, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        alert('✅ Vehicle added successfully!');
      }
      
      setForm({ vehicle_type: '', no_of_vehicles: '', availability: true });
      setEditingVehicleId(null);
      fetchVehicles();
    } catch (err) {
      console.error('Operation failed:', err);
      if (err.response?.status === 401) {
        alert('❌ Please login again.');
      } else {
        alert('❌ Operation failed. Please try again.');
      }
    }
  };

  const handleEdit = (vehicle) => {
    setForm(vehicle);
    setEditingVehicleId(vehicle.vehicle_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete this vehicle?')) {
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/vehicles/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      alert('✅ Vehicle deleted successfully!');
      fetchVehicles();
    } catch (err) {
      console.error('Delete failed:', err);
      if (err.response?.status === 401) {
        alert('❌ Please login again.');
      } else {
        alert('❌ Delete failed. Please try again.');
      }
    }
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading vehicles...</p>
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
      {/* Form */}
      <div className="card shadow mb-4">
        <div className="card-header">
          <h5 className="mb-0">{editingVehicleId ? '✏️ Edit Vehicle' : '➕ Add Vehicle'}</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleAddOrUpdate}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Vehicle Type *</label>
                <input
                  type="text"
                  name="vehicle_type"
                  value={form.vehicle_type}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="Enter vehicle type"
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Number of Vehicles *</label>
                <input
                  type="number"
                  name="no_of_vehicles"
                  value={form.no_of_vehicles}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  min="1"
                  placeholder="Enter number of vehicles"
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Availability</label>
                <div className="form-check">
                  <input
                    type="checkbox"
                    name="availability"
                    checked={form.availability}
                    onChange={handleInputChange}
                    className="form-check-input"
                  />
                  <label className="form-check-label">
                    Available
                  </label>
                </div>
              </div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" type="submit">
                {editingVehicleId ? 'Update Vehicle' : 'Add Vehicle'}
              </button>
              {editingVehicleId && (
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => {
                    setEditingVehicleId(null);
                    setForm({ vehicle_type: '', no_of_vehicles: '', availability: true });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Vehicle Table */}
      <div className="card shadow">
        <div className="card-header">
          <h5 className="mb-0">🚗 Vehicle Management</h5>
        </div>
        <div className="card-body">
          {vehicles.length === 0 ? (
            <div className="text-center py-5">
              <h5 className="text-muted">No vehicles found</h5>
              <p className="text-muted">Add vehicles to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Type</th>
                    <th>No. Available</th>
                    <th>Availability</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((vehicle, index) => (
                    <tr key={vehicle.vehicle_id}>
                      <td>{index + 1}</td>
                      <td>
                        <span className="badge bg-info">{vehicle.vehicle_type}</span>
                      </td>
                      <td>{vehicle.no_of_vehicles}</td>
                      <td>
                        <span className={`badge ${vehicle.availability ? 'bg-success' : 'bg-danger'}`}>
                          {vehicle.availability ? 'Available' : 'Unavailable'}
                        </span>
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            className="btn btn-sm btn-info"
                            onClick={() => handleEdit(vehicle)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(vehicle.vehicle_id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Vehicles;
