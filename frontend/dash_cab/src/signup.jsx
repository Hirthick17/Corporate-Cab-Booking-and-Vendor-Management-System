import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function Signup() {
  const [company_id, setCompanyId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [company_name, setCompanyName] = useState('');
  const [mobile_number, setMobileNumber] = useState('');
  const navigate = useNavigate();

  function handleSubmit(event) {
    event.preventDefault();
    console.log('Company ID:', company_id, 'Email:', email, 'Password:', password, 'Role:', role, 'Company Name:', company_name, 'Mobile:', mobile_number);

    axios.post('http://localhost:3001/signup', {
      company_id,
      email,
      password,
      role,
      company_name,
      mobile_number
    })
    .then((res) => {
      console.log('Signup response:', res.data);
      alert('✅ Signup Successful!');
      navigate('/login');
    })
    .catch((err) => {
      console.error('Signup error:', err);
      if (err.response) {
        alert(err.response.data.message || '❌ Signup failed.');
      } else {
        alert('❌ Signup failed.');
      }
    });
  }

  return (
    <div className="d-flex justify-content-center align-items-center bg-light" style={{ minHeight: '100vh', width: '100vw', overflow: 'hidden' }}>
      <div className="p-4 bg-white shadow rounded" style={{ width: '100%', maxWidth: '400px', boxSizing: 'border-box' }}>
        <h4 className="mb-4 text-center text-primary" style={{ fontSize: '1.5rem', fontWeight: '600' }}>Signup</h4>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Company ID</label>
            <input 
              type="text" 
              className="form-control"
              value={company_id}
              onChange={(e) => setCompanyId(e.target.value)}
              placeholder="Enter unique company ID"
              required
            />
          </div>
          <div className="mb-3">
            <label>Company Name</label>
            <input 
              type="text" 
              className="form-control"
              value={company_name}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Enter company name"
              required
            />
          </div>
          <div className="mb-3">
            <label>Email</label>
            <input 
              type="email" 
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email address"
              required
            />
          </div>
          <div className="mb-3">
            <label>Mobile Number</label>
            <input 
              type="tel" 
              className="form-control"
              value={mobile_number}
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="Enter mobile number"
              required
            />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input 
              type="password" 
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
            />
          </div>
          <div className="mb-3">
            <label>Role</label>
            <select 
              className="form-control"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select Role</option>
              <option value="company">Company</option>
              <option value="vendor">Vendor</option>
            </select>
          </div>
          <button type="submit" className="btn btn-primary w-100">Signup</button>
        </form>
      </div>
    </div>
  );
}

export default Signup;
