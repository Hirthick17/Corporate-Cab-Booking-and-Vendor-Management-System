import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function Drivers() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    driver_name: '',
    mobile_number: '',
    email: '',
    address: '',
    employee_id: '',
  });
  const [editingDriverId, setEditingDriverId] = useState(null);

  useEffect(() => {
    fetchDrivers();
  }, []);

  const fetchDrivers = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('http://localhost:3001/drivers', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setDrivers(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching drivers:', err);
      if (err.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch drivers.');
      }
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddOrUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      if (editingDriverId) {
        // Update
        await axios.put(`http://localhost:3001/drivers/${editingDriverId}`, form, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        alert('✅ Driver updated successfully!');
      } else {
        // Add
        await axios.post('http://localhost:3001/drivers', form, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        alert('✅ Driver added successfully!');
      }
      
      setForm({ driver_name: '', mobile_number: '', email: '', address: '', employee_id: '' });
      setEditingDriverId(null);
      fetchDrivers();
    } catch (err) {
      console.error('Operation failed:', err);
      if (err.response?.status === 401) {
        alert('❌ Please login again.');
      } else {
        alert('❌ Operation failed. Please try again.');
      }
    }
  };

  const handleEdit = (driver) => {
    setForm(driver);
    setEditingDriverId(driver.driver_id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure to delete this driver?')) {
      return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
      alert('❌ Please login first.');
      return;
    }

    try {
      await axios.delete(`http://localhost:3001/drivers/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      alert('✅ Driver deleted successfully!');
      fetchDrivers();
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
        <p className="mt-2">Loading drivers...</p>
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
          <h5 className="mb-0">{editingDriverId ? '✏️ Edit Driver' : '➕ Add Driver'}</h5>
        </div>
        <div className="card-body">
          <form onSubmit={handleAddOrUpdate}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Driver Name *</label>
                <input
                  type="text"
                  name="driver_name"
                  value={form.driver_name}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="Enter driver name"
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Mobile Number *</label>
                <input
                  type="tel"
                  name="mobile_number"
                  value={form.mobile_number}
                  onChange={handleInputChange}
                  className="form-control"
                  required
                  placeholder="Enter mobile number"
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter email"
                />
              </div>
            </div>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Address</label>
                <input
                  type="text"
                  name="address"
                  value={form.address}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter address"
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label">Employee ID</label>
                <input
                  type="text"
                  name="employee_id"
                  value={form.employee_id}
                  onChange={handleInputChange}
                  className="form-control"
                  placeholder="Enter employee ID"
                />
              </div>
            </div>
            <div className="d-flex gap-2">
              <button className="btn btn-primary" type="submit">
                {editingDriverId ? 'Update Driver' : 'Add Driver'}
              </button>
              {editingDriverId && (
                <button
                  className="btn btn-secondary"
                  type="button"
                  onClick={() => {
                    setEditingDriverId(null);
                    setForm({ driver_name: '', mobile_number: '', email: '', address: '', employee_id: '' });
                  }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Driver Table */}
      <div className="card shadow">
        <div className="card-header">
          <h5 className="mb-0">👨‍✈️ Driver Management</h5>
        </div>
        <div className="card-body">
          {drivers.length === 0 ? (
            <div className="text-center py-5">
              <h5 className="text-muted">No drivers found</h5>
              <p className="text-muted">Add drivers to get started.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th>Address</th>
                    <th>Employee ID</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {drivers.map((driver, index) => (
                    <tr key={driver.driver_id}>
                      <td>{index + 1}</td>
                      <td>{driver.driver_name}</td>
                      <td>{driver.mobile_number}</td>
                      <td>{driver.email || 'N/A'}</td>
                      <td>
                        <small className="text-muted">{driver.address || 'N/A'}</small>
                      </td>
                      <td>{driver.employee_id || 'N/A'}</td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            className="btn btn-sm btn-info"
                            onClick={() => handleEdit(driver)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(driver.driver_id)}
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

export default Drivers;
