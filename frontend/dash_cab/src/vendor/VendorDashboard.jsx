import React from 'react';
import { Link,Outlet } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

function VendorDashboard() {
  return (
    <div>
      <h2 className="text-primary mb-4">🚗 Vendor Dashboard</h2>
      
      <div className="row">
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-primary">
            <div className="card-body text-center">
              <h5 className="card-title">📋 Total Bookings</h5>
              <h3>0</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-white bg-success">
            <div className="card-body text-center">
              <h5 className="card-title">✅ Completed</h5>
              <h3>0</h3>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card text-dark bg-warning">
            <div className="card-body text-center">
              <h5 className="card-title">🕒 Pending</h5>
              <h3>0</h3>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow">
        <div className="card-body">
          <h5 className="card-title">Welcome to Your Vendor Dashboard</h5>
          <p className="card-text">
            Manage your cab services, drivers, vehicles, and bookings all in one place.
          </p>
          <div className="row mt-3">
            <div className="col-md-3">
              <Link to="/vendor-dashboard/all-bookings" className="text-decoration-none">
                <div className="text-center">
                  <h6>📋 All Bookings</h6>
                  <p className="text-muted">View all bookings</p>
                </div>
              </Link>
            </div>
            <div className="col-md-3">
              <Link to="/vendor-dashboard/live-requests" className="text-decoration-none">
                <div className="text-center">
                  <h6>🚖 Live Requests</h6>
                  <p className="text-muted">Handle incoming requests</p>
                </div>
              </Link>
            </div>
            <div className="col-md-3">
              <Link to="/vendor-dashboard/drivers" className="text-decoration-none">
                <div className="text-center">
                  <h6>👥 Drivers</h6>
                  <p className="text-muted">Manage your drivers</p>
                </div>
              </Link>
            </div>
            <div className="col-md-3">
              <Link to="/vendor-dashboard/vehicles" className="text-decoration-none">
                <div className="text-center">
                  <h6>🚗 Vehicles</h6>
                  <p className="text-muted">Manage your fleet</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default VendorDashboard;