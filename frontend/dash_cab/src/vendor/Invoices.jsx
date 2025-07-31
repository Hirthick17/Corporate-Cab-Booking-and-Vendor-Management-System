import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const Invoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setError('❌ Please login first.');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.get('http://localhost:3001/invoices', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      setInvoices(response.data);
      setLoading(false);
    } catch (err) {
      console.error("❌ Failed to fetch invoices:", err);
      if (err.response?.status === 401) {
        setError('❌ Please login again.');
      } else {
        setError('❌ Failed to fetch invoices.');
      }
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-2">Loading invoices...</p>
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
        <h4 className="mb-0">🧾 Billing & Invoices</h4>
      </div>
      <div className="card-body">
        {invoices.length === 0 ? (
          <div className="text-center py-5">
            <h5 className="text-muted">No invoices found</h5>
            <p className="text-muted">Invoices will appear here once generated.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover">
              <thead className="table-light">
                <tr>
                  <th>#</th>
                  <th>Invoice ID</th>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Route</th>
                  <th>Distance (km)</th>
                  <th>Base Fare</th>
                  <th>Extra Charges</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice, index) => (
                  <tr key={invoice.invoice_id}>
                    <td>{index + 1}</td>
                    <td>
                      <span className="badge bg-primary">#{invoice.invoice_id}</span>
                    </td>
                    <td>
                      <span className="badge bg-secondary">{invoice.booking_id}</span>
                    </td>
                    <td>{invoice.customer_name}</td>
                    <td>{new Date(invoice.date).toLocaleDateString()}</td>
                    <td>
                      <small>
                        <strong>From:</strong> {invoice.pickup_location}<br/>
                        <strong>To:</strong> {invoice.drop_location}
                      </small>
                    </td>
                    <td>{invoice.kilometers || 'N/A'}</td>
                    <td>{invoice.base_fare ? formatCurrency(invoice.base_fare) : 'N/A'}</td>
                    <td>{invoice.extra_charges ? formatCurrency(invoice.extra_charges) : 'N/A'}</td>
                    <td>
                      <strong className="text-success">
                        {invoice.total_fare ? formatCurrency(invoice.total_fare) : 'N/A'}
                      </strong>
                    </td>
                    <td>
                      <span className={`badge ${
                        invoice.status === 'Paid' ? 'bg-success' :
                        invoice.status === 'Overdue' ? 'bg-danger' : 'bg-warning'
                      }`}>
                        {invoice.status}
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

export default Invoices;
