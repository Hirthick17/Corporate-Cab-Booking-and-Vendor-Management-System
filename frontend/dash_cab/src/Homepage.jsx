import React from "react";
import { Link } from "react-router-dom";
import "./Homepage.css";

function Homepage() {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <h1 className="hero-title">
                  Your Trusted<span className="text-primary">Cab Booking</span> Platform
                </h1>
                <p className="hero-subtitle">
                  Connect companies with reliable cab services. Manage bookings, drivers, and invoices 
                  with our comprehensive dashboard solution.
                </p>
                <div className="hero-buttons">
                  <Link to="/login" className="btn btn-primary btn-lg me-3">
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Get Started
                  </Link>
                  <Link to="/signup" className="btn btn-outline-primary btn-lg">
                    <i className="fas fa-user-plus me-2"></i>
                    Sign Up
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-image">
                <div className="floating-card card-1">
                  <i className="fas fa-car text-primary"></i>
                  <span>Smart Booking</span>
                </div>
                <div className="floating-card card-2">
                  <i className="fas fa-users text-info"></i>
                  <span>Driver Management</span>
                </div>
                <div className="floating-card card-3">
                  <i className="fas fa-chart-line text-success"></i>
                  <span>Analytics</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="section-title">Why Choose DashCab?</h2>
              <p className="section-subtitle">
                Comprehensive solutions for both cab vendors and companies
              </p>
            </div>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-calendar-check"></i>
                </div>
                <h4>Smart Booking</h4>
                <p>Efficient booking management with real-time availability and instant confirmations.</p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-users-cog"></i>
                </div>
                <h4>Driver Management</h4>
                <p>Comprehensive driver profiles, ratings, and performance tracking system.</p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-file-invoice-dollar"></i>
                </div>
                <h4>Invoice Management</h4>
                <p>Automated invoice generation and payment tracking for seamless transactions.</p>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-3">
              <div className="feature-card">
                <div className="feature-icon">
                  <i className="fas fa-chart-bar"></i>
                </div>
                <h4>Analytics Dashboard</h4>
                <p>Detailed insights and reports to optimize your cab booking operations.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section py-5 bg-light">
        <div className="container">
          <div className="row">
            <div className="col-lg-6">
              <div className="services-content">
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">
                  Tailored solutions for different user types
                </p>
                
                <div className="service-item">
                  <div className="service-icon">
                    <i className="fas fa-building"></i>
                  </div>
                  <div className="service-content">
                    <h4>For Companies</h4>
                    <p>Provide reliable transportation for your employees with our corporate booking system. 
                    Track usage, manage budgets, and ensure employee safety.</p>
                  </div>
                </div>
                
                <div className="service-item">
                  <div className="service-icon">
                    <i className="fas fa-taxi"></i>
                  </div>
                  <div className="service-content">
                    <h4>For Cab Vendors</h4>
                    <p>Manage your fleet, drivers, and bookings efficiently. Handle live requests, 
                    track earnings, and grow your business with our comprehensive dashboard.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="services-image">
                <div className="stats-card">
                  <div className="stat-item">
                    <h3 style={{ color: "white" }}>1000+</h3>
                    <p>Active Users</p>
                  </div>
                  <div className="stat-item">
                    <h3 style={{ color: "white" }}>500+</h3>
                    <p>Drivers</p>
                  </div>
                  <div className="stat-item">
                    <h3 style={{ color: "white" }}>50+</h3>
                    <p>Companies</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section py-5" style={{ backgroundColor: "blue" }}>
        <div className="container">
          <div className="row justify-content-center text-center">
            <div className="col-lg-8">
              <h2 className="cta-title">Ready to Get Started?</h2>
              <p className="cta-subtitle">
                Join thousands of users who trust DashCab for their transportation needs
              </p>
              <div className="cta-buttons">
                <Link to="/signup" className="btn btn-primary btn-lg me-3">
                  <i className="fas fa-rocket me-2"></i>
                  Start Free Trial
                </Link>
                <Link to="/login" className="btn btn-outline-primary btn-lg">
                  <i className="fas fa-play me-2"></i>
                  Watch Demo
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer-section py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5 className="text-white mb-3">
                <i className="fas fa-car me-2"></i>
                DashCab
              </h5>
              <p className="text-light">
                Your trusted partner in cab booking and fleet management solutions.
              </p>
            </div>
            <div className="col-md-6 text-md-end">
              <div className="footer-links">
                <Link to="/login" className="text-light me-3">Login</Link>
                <Link to="/signup" className="text-light me-3">Sign Up</Link>
                <a href="#support" className="text-light me-3">Support</a>
                <a href="#contact" className="text-light">Contact</a>
              </div>
            </div>
          </div>
          <hr className="border-light my-3" />
          <div className="row">
            <div className="col-12 text-center">
              <p className="text-light mb-0">
                © 2024 DashCab. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Homepage;
