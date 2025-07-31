import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Login() {
  const [company_id, setCompanyId] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Demo credentials for easy testing
  const demoCredentials = {
    company: { id: 'COMP001', password: 'password', role: 'company' },
    vendor: { id: 'VEND001', password: 'password', role: 'vendor' }
  };

  const fillDemoCredentials = (type) => {
    const creds = demoCredentials[type];
    setCompanyId(creds.id);
    setPassword(creds.password);
    setRole(creds.role);
  };

  function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    console.log('Company ID:', company_id, 'Password:', password, 'Role:', role);

    axios.post('http://localhost:3001/login', {
      company_id,
      password,
      role
    })
    .then((res) => {
      console.log('Login response:', res.data);

      if (res.data.message === "Login successful") {
        // Store JWT token and user info
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        
        setError('✅ Login successful!');
        
        // Navigate based on role
        setTimeout(() => {
          if (role === "vendor") {
            navigate('/vendor-dashboard');
          } else if (role === "company") {
            navigate('/company');
          } else {
            setError("Unknown role. Please contact admin.");
          }
        }, 1000);
      } else {
        setError("❌ Invalid credentials. Please check your details.");
      }
    })
    .catch((err) => {
      console.error('❌ Axios Error:', err);
      if (err.response) {
        console.error('Server responded with:', err.response.status, err.response.data);
        if (err.response.status === 401) {
          setError('❌ Invalid credentials. Please check your Company ID, Password, and Role.');
        } else {
          setError(err.response.data.message || '❌ Login failed.');
        }
      } else if (err.request) {
        console.error('Request made but no response:', err.request);
        setError('❌ Network error. Please check your connection and ensure the backend server is running.');
      } else {
        console.error('Error in setting up request:', err.message);
        setError('❌ Network or server error.');
      }
    })
    .finally(() => {
      setLoading(false);
    });
  }

  return (
    <div className="d-flex justify-content-center align-items-center bg-light" style={{ minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
      <div className="p-4 bg-white shadow rounded" style={{ width: '100%', maxWidth: '450px', boxSizing: 'border-box' }}>
        <h4 className="mb-4 text-center text-primary" style={{ fontSize: '1.5rem', fontWeight: '600' }}>🚗 Cab Dashboard Login</h4>
        
        {/* Demo Credentials Section */}
        <div className="mb-4 p-3 bg-light rounded">
          <h6 className="text-muted mb-2">💡 Demo Credentials (Click to fill):</h6>
          <div className="d-flex gap-2">
            <button 
              type="button" 
              className="btn btn-outline-primary btn-sm"
              onClick={() => fillDemoCredentials('company')}
            >
              Company Demo
            </button>
            <button 
              type="button" 
              className="btn btn-outline-success btn-sm"
              onClick={() => fillDemoCredentials('vendor')}
            >
              Vendor Demo
            </button>
          </div>
        </div>

        {/* Error/Success Message */}
        {error && (
          <div className={`alert ${error.includes('✅') ? 'alert-success' : 'alert-danger'} mb-3`}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Company ID *</label>
            <input 
              type="text" 
              className="form-control"
              value={company_id}
              onChange={(e) => setCompanyId(e.target.value)}
              placeholder="Enter your company ID (e.g., COMP001, VEND001)"
              required
              disabled={loading}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Password *</label>
            <input 
              type="password" 
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              disabled={loading}
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Role *</label>
            <select 
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
              disabled={loading}
            >
              <option value="">Select Role</option>
              <option value="company">Company</option>
              <option value="vendor">Vendor</option>
            </select>
          </div>
          <button 
            type="submit" 
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                Logging in...
              </>
            ) : (
              'Login'
            )}
          </button>
        </form>

        {/* Help Section */}
        <div className="mt-4 p-3 bg-light rounded">
          <h6 className="text-muted mb-2">📋 Available Credentials:</h6>
          <div className="small text-muted">
            <div><strong>Companies:</strong> COMP001, COMP002 (Password: password)</div>
            <div><strong>Vendors:</strong> VEND001, VEND002, VEND003 (Password: password)</div>
          </div>
        </div>

        <div className="mt-3 text-center">
          <button 
            type="button" 
            className="btn btn-link text-decoration-none"
            onClick={() => navigate('/signup')}
          >
            Don't have an account? Sign up
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
