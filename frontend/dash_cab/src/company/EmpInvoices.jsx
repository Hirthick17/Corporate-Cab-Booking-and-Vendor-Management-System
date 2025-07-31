import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function EmpInvoices() {
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setMessage('❌ Please login first.');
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
    } catch (error) {
      console.error('Error fetching invoices:', error);
      if (error.response?.status === 401) {
        setMessage('❌ Please login again.');
      } else {
        setMessage('❌ Failed to fetch invoices.');
      }
      setLoading(false);
    }
  };

  const generateInvoice = async (bookingId, kilometers, earlyArrivalMinutes = 0) => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      setMessage('❌ Please login first.');
      return;
    }

    try {
      const response = await axios.post(`http://localhost:3001/generate-invoice/${bookingId}`, {
        kilometers: parseFloat(kilometers),
        early_arrival_minutes: parseInt(earlyArrivalMinutes)
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      
      setMessage('✅ Invoice generated successfully!');
      fetchInvoices(); // Refresh the list
    } catch (error) {
      console.error('Error generating invoice:', error);
      if (error.response?.status === 401) {
        setMessage('❌ Please login again.');
      } else {
        setMessage('❌ Failed to generate invoice.');
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  if (loading) {
    return (
      <div className="container mt-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading invoices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header">
          <h4 className="mb-0">📄 Invoice Management</h4>
        </div>
        <div className="card-body">
          {message && (
            <div className={`alert ${message.includes('✅') ? 'alert-success' : 'alert-danger'}`}>
              {message}
            </div>
          )}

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
                    <th>Invoice ID</th>
                    <th>Booking ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Route</th>
                    <th>Distance (km)</th>
                    <th>Base Fare</th>
                    <th>Extra Charges</th>
                    <th>Total Fare</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.invoice_id}>
                      <td>
                        <span className="badge bg-primary">#{invoice.invoice_id}</span>
                      </td>
                      <td>
                        <span className="badge bg-secondary">{invoice.booking_id}</span>
                      </td>
                      <td>{invoice.customer_name}</td>
                      <td>{formatDate(invoice.date)}</td>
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
                      <td>
                        {!invoice.total_fare && (
                          <button
                            className="btn btn-sm btn-primary"
                            onClick={() => {
                              const kilometers = prompt('Enter distance in kilometers:');
                              const earlyMinutes = prompt('Enter early arrival minutes (if any):', '0');
                              if (kilometers && !isNaN(kilometers)) {
                                generateInvoice(invoice.booking_id, kilometers, earlyMinutes);
                              }
                            }}
                          >
                            Generate Invoice
                          </button>
                        )}
                        {invoice.total_fare && (
                          <button
                            className="btn btn-sm btn-success"
                            onClick={() => {
                              // Print or download invoice
                              alert('Invoice download feature coming soon!');
                            }}
                          >
                            Download
                          </button>
                        )}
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

export default EmpInvoices;
