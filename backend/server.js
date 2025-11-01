const express = require('express');
const cors = require('cors');
const mysql = require('mysql');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// JWT Secret (in production, use environment variable)
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password123',
  database: 'cab_dash'
});

db.connect((err) => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('✅ Connected to MySQL as ID', db.threadId);
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Login Route with JWT
app.post('/login', async (req, res) => {
  const { company_id, password, role } = req.body;
  
  const sql = "SELECT * FROM cab_data WHERE company_id = ? AND role = ?";
  db.query(sql, [company_id, role], async (err, data) => {
    if (err) {
      console.error('Login error:', err);
      return res.status(500).json({ message: "Login failed" });
    }
    
    if (data.length === 0) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const user = data[0];
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        id: user.id, 
        company_id: user.company_id, 
        role: user.role,
        company_name: user.company_name 
      }, 
      JWT_SECRET, 
      { expiresIn: '24h' }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        company_id: user.company_id,
        role: user.role,
        company_name: user.company_name
      }
    });
  });
});

// Signup Route with password hashing
app.post('/signup', async (req, res) => {
  const { company_id, email, password, role, company_name, mobile_number } = req.body;
  
  try {
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const sql = "INSERT INTO cab_data(company_id, email, password, role, company_name, mobile_number) VALUES (?, ?, ?, ?, ?, ?)";
    const values = [company_id, email, hashedPassword, role, company_name, mobile_number];

    db.query(sql, values, (err, result) => {
      if (err) {
        console.error('Signup error:', err);
        return res.status(500).json({ message: "Signup failed", error: err.message });
      }

      if (result.affectedRows === 1) {
        return res.status(200).json({ message: "Signup successful" });
      } else {
        return res.status(500).json({ message: "Signup failed" });
      }
    });
  } catch (error) {
    console.error('Password hashing error:', error);
    return res.status(500).json({ message: "Signup failed" });
  }
});

// Generate next booking ID
function generateNextBookingId(callback) {
  const sql = "SELECT booking_id FROM bookings ORDER BY booking_id DESC LIMIT 1";
  db.query(sql, (err, results) => {
    if (err) return callback(err);

    let nextNumber = 1;
    if (results.length > 0 && results[0].booking_id) {
      const lastId = results[0].booking_id;
      const numericPart = parseInt(lastId.replace(/[^\d]/g, ""), 10);
      if (!isNaN(numericPart)) {
        nextNumber = numericPart + 1;
      }
    }

    const newId = `B${String(nextNumber).padStart(3, '0')}`;
    return callback(null, newId);
  });
}

// Manual booking with time fields
app.post('/company/emp-book', authenticateToken, (req, res) => {
  const {
    guest_name,
    pickup_location,
    drop_location,
    date,
    start_time,
    end_time,
    vehicle,
    email,
    mobile_number,
    status = 'Pending'
  } = req.body;

  const customer_name = guest_name;
  const mobile = mobile_number;
  const company_id = req.user.company_id;

  generateNextBookingId((err, newBookingId) => {
    if (err) {
      console.error("❌ Failed to generate booking ID:", err);
      return res.status(500).json({ message: "Booking ID generation failed" });
    }

    const bookingSql = `
      INSERT INTO bookings 
        (booking_id, customer_name, pickup_location, drop_location, date, start_time, end_time, status, email, mobile_number, vehicle, company_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const bookingValues = [
      newBookingId,
      customer_name,
      pickup_location,
      drop_location,
      date,
      start_time,
      end_time,
      status,
      email,
      mobile,
      vehicle,
      company_id
    ];

    db.query(bookingSql, bookingValues, (bookingErr, bookingResult) => {
      if (bookingErr) {
        console.error("❌ Failed to insert into bookings:", bookingErr);
        return res.status(500).json({ message: "Booking failed", error: bookingErr });
      }

      const empSql = `
        INSERT INTO employee_bookings
          (booking_id, guest_name, pickup_location, drop_location, date, start_time, end_time, vehicle, status, company_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      const empValues = [
        newBookingId,
        guest_name,
        pickup_location,
        drop_location,
        date,
        start_time,
        end_time,
        vehicle,
        status,
        company_id
      ];

      db.query(empSql, empValues, (empErr, empResult) => {
        if (empErr) {
          console.error("❌ Failed to insert into employee_bookings:", empErr);
          return res.status(500).json({ message: "Employee booking failed", error: empErr });
        }

        return res.status(200).json({ message: "Employee booking created successfully", booking_id: newBookingId });
      });
    });
  });
});

// Get pending bookings older than 30 minutes
app.get('/pending-bookings-older-than-30min', authenticateToken, (req, res) => {
  const sql = `
    SELECT * FROM bookings 
    WHERE status = 'Pending' 
    AND created_at < DATE_SUB(NOW(), INTERVAL 30 MINUTE)
  `;
  
  db.query(sql, (err, data) => {
    if (err) {
      console.error('Error fetching old pending bookings:', err);
      return res.status(500).json({ error: "Failed to fetch old pending bookings" });
    }
    res.json(data);
  });
});

// Push booking to open market after 30 minutes
app.post('/push-to-open-market/:booking_id', authenticateToken, (req, res) => {
  const { booking_id } = req.params;
  
  const sql = 'UPDATE bookings SET status = ? WHERE booking_id = ?';
  db.query(sql, ['OpenMarket', booking_id], (err, result) => {
    if (err) {
      console.error('Error pushing to open market:', err);
      return res.status(500).json({ error: "Failed to push to open market" });
    }
    res.json({ message: 'Booking pushed to Open Market' });
  });
});

// Live requests
app.get('/live-requests', authenticateToken, (req, res) => {
  const sql = "SELECT * FROM bookings WHERE status = 'Pending'";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send("Error retrieving live requests");
    res.json(results);
  });
});

// Update booking status
app.post('/update-booking-status', authenticateToken, (req, res) => {
  const { booking_id, status } = req.body;
  const sql = "UPDATE bookings SET status = ? WHERE booking_id = ?";
  db.query(sql, [status, booking_id], (err, result) => {
    if (err) return res.status(500).send("Status update failed");
    res.send("Status updated successfully");
  });
});

// Accept booking with driver and vehicle assignment
app.put('/bookings/:booking_id/accept', authenticateToken, (req, res) => {
  const { booking_id } = req.params;
  const { driver_id, vehicle_id } = req.body;

  const sql = `
    UPDATE bookings 
    SET status = 'Accepted', driver_id = ?, vehicle_id = ?
    WHERE booking_id = ?
  `;

  const values = [driver_id, vehicle_id, booking_id];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error('Error updating booking status:', err);
      return res.status(500).json({ message: 'Failed to accept booking', error: err });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.status(200).json({ message: 'Booking accepted successfully' });
  });
});

// Decline booking
app.put('/bookings/:booking_id/decline', authenticateToken, (req, res) => {
  const { booking_id } = req.params;
  const sql = 'UPDATE bookings SET status = ? WHERE booking_id = ?';
  db.query(sql, ['Declined', booking_id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(200).json({ message: 'Booking declined' });
  });
});

// Generate invoice
app.post('/generate-invoice/:booking_id', authenticateToken, (req, res) => {
  const { booking_id } = req.params;
  const { kilometers, early_arrival_minutes = 0 } = req.body;

  // Calculate fares
  const base_fare = kilometers * 10; // Rs 10 per km
  const extra_charges = early_arrival_minutes * 2; // Rs 2 per minute early arrival
  const total_fare = base_fare + extra_charges;

  // Update booking with fare details
  const updateBookingSql = `
    UPDATE bookings 
    SET kilometers = ?, base_fare = ?, extra_charges = ?, total_fare = ?
    WHERE booking_id = ?
  `;

  db.query(updateBookingSql, [kilometers, base_fare, extra_charges, total_fare, booking_id], (err, result) => {
    if (err) {
      console.error('Error updating booking with fare:', err);
      return res.status(500).json({ error: 'Failed to update booking' });
    }

    // Create invoice
    const invoiceSql = `
      INSERT INTO invoices 
        (booking_id, company_id, vendor_id, customer_name, pickup_location, drop_location, 
         date, start_time, end_time, kilometers, base_fare, extra_charges, total_fare)
      SELECT 
        booking_id, company_id, vendor_id, customer_name, pickup_location, drop_location,
        date, start_time, end_time, kilometers, base_fare, extra_charges, total_fare
      FROM bookings 
      WHERE booking_id = ?
    `;

    db.query(invoiceSql, [booking_id], (invoiceErr, invoiceResult) => {
      if (invoiceErr) {
        console.error('Error creating invoice:', invoiceErr);
        return res.status(500).json({ error: 'Failed to create invoice' });
      }

      res.json({
        message: 'Invoice generated successfully',
        invoice_id: invoiceResult.insertId,
        total_fare
      });
    });
  });
});

// Get invoices
app.get('/invoices', authenticateToken, (req, res) => {
  const company_id = req.user.company_id;
  const role = req.user.role;

  let sql = "SELECT * FROM invoices";
  let values = [];

  if (role === 'company') {
    sql += " WHERE company_id = ?";
    values.push(company_id);
  } else if (role === 'vendor') {
    sql += " WHERE vendor_id = ?";
    values.push(company_id);
  }

  sql += " ORDER BY generated_at DESC";

  db.query(sql, values, (err, results) => {
    if (err) {
      console.error('Error fetching invoices:', err);
      return res.status(500).json({ error: 'Failed to fetch invoices' });
    }
    res.json(results);
  });
});

// Company dashboard stats
app.get('/company/booking-stats', authenticateToken, (req, res) => {
  const company_id = req.user.company_id;
  
  const sql = `
    SELECT 
      COUNT(*) AS total,
      SUM(status = 'Completed') AS completed,
      SUM(status = 'Pending') AS pending,
      SUM(status = 'Declined') AS declined
    FROM employee_bookings
    WHERE company_id = ?
  `;

  db.query(sql, [company_id], (err, results) => {
    if (err) {
      console.error("❌ Stats fetch error:", err);
      return res.status(500).json({ error: 'Failed to fetch stats' });
    }

    res.json(results[0]);
  });
});

// Get company employee bookings
app.get('/company/employee-bookings', authenticateToken, (req, res) => {
  const company_id = req.user.company_id;
  
  const sql = "SELECT * FROM employee_bookings WHERE company_id = ? ORDER BY date DESC";
  
  db.query(sql, [company_id], (err, results) => {
    if (err) {
      console.error('Error fetching employee bookings:', err);
      return res.status(500).json({ error: 'Failed to fetch employee bookings' });
    }
    res.json(results);
  });
});

// Vehicles endpoints
app.get('/vehicles', authenticateToken, (req, res) => {
  const sql = "SELECT * FROM vehicles";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error fetching vehicles:", err);
      return res.status(500).json({ error: "Failed to fetch vehicles" });
    }
    res.json(result);
  });
});

app.post('/vehicles', authenticateToken, (req, res) => {
  const { vehicle_type, no_of_vehicles, availability } = req.body;
  const sql = `INSERT INTO vehicles (vehicle_type, no_of_vehicles, availability) VALUES (?, ?, ?)`;
  db.query(sql, [vehicle_type, no_of_vehicles, availability], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Vehicle added' });
  });
});

app.put('/vehicles/:id', authenticateToken, (req, res) => {
  const { vehicle_type, no_of_vehicles, availability } = req.body;
  const sql = `UPDATE vehicles SET vehicle_type=?, no_of_vehicles=?, availability=? WHERE vehicle_id=?`;
  db.query(sql, [vehicle_type, no_of_vehicles, availability, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Vehicle updated' });
  });
});

app.delete('/vehicles/:id', authenticateToken, (req, res) => {
  db.query('DELETE FROM vehicles WHERE vehicle_id=?', [req.params.id], (err, result) => {
    if (err) {
      console.error("❌ Delete Error:", err);
      return res.status(500).json({ error: err });
    }
    res.json({ message: 'Vehicle deleted' });
  });
});

// Drivers endpoints
app.get('/drivers', authenticateToken, (req, res) => {
  const sql = "SELECT * FROM drivers";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error fetching drivers:", err);
      return res.status(500).json({ error: "Failed to fetch drivers" });
    }
    res.json(result);
  });
});

app.post('/drivers', authenticateToken, (req, res) => {
  const { driver_name, mobile_number, email, address, employee_id } = req.body;
  const sql = `INSERT INTO drivers (driver_name, mobile_number, email, address, employee_id) VALUES (?, ?, ?, ?, ?)`;
  db.query(sql, [driver_name, mobile_number, email, address, employee_id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: 'Driver added' });
  });
});

app.put('/drivers/:id', authenticateToken, (req, res) => {
  const { driver_name, mobile_number, email, address, employee_id } = req.body;
  const sql = `UPDATE drivers SET driver_name=?, mobile_number=?, email=?, address=?, employee_id=? WHERE driver_id=?`;
  db.query(sql, [driver_name, mobile_number, email, address, employee_id, req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Driver updated' });
  });
});

app.delete('/drivers/:id', authenticateToken, (req, res) => {
  db.query('DELETE FROM drivers WHERE driver_id=?', [req.params.id], (err) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Driver deleted' });
  });
});

// Open market bookings
app.get('/open-market', authenticateToken, (req, res) => {
  const sql = "SELECT * FROM bookings WHERE status = 'OpenMarket'";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("❌ Error fetching open market bookings:", err);
      return res.status(500).json({ error: "Failed to fetch open market bookings" });
    }
    res.json(result);
  });
});

app.post('/vendor-dashboard/manual-bookings', (req, res) => {
  // Example: Save booking to database
  const {
    customer_name,
    pickup_location,
    drop_location,
    date,
    start_time,
    end_time,
    vehicle,
    email,
    mobile,
    status = 'Pending'
  } = req.body;

  console.log("Received Manual Booking Request", req.body);

  // Generate booking_id or use your existing logic
  const booking_id = Date.now().toString(); // Example only

  const sql = `
    INSERT INTO bookings 
      (booking_id, customer_name, pickup_location, drop_location, date, start_time, end_time, status, email, mobile_number, vehicle)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    booking_id,
    customer_name,
    pickup_location,
    drop_location,
    date,
    start_time,
    end_time,
    status,
    email,
    mobile,
    vehicle
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error("❌ Failed to insert manual booking:", err);
      return res.status(500).json({ message: "Booking failed", error: err });
    }
    return res.status(200).json({ message: "Manual booking created successfully", booking_id });
  });
});

app.get("/vendor-dashboard/all-bookings", (req, res) => {
  const sql = "SELECT * FROM bookings";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("SQL Error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    console.log("All booking results:", results);
    res.json(results);
  });
});




// Server Start
app.listen(3001, () => {
    console.log("Server running on port 3001");
});
