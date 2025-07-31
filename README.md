<<<<<<< HEAD
# 🚗 Cab Dashboard System

A comprehensive cab booking and management system with separate interfaces for companies and vendors.

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### 1. Database Setup
```sql
-- Run the database setup script
mysql -u root -p < setup-database.sql
```

### 2. Backend Setup
```bash
cd backend
npm install
npm start
```
Backend will run on: http://localhost:3001

### 3. Frontend Setup
```bash
cd frontend/dash_cab
npm install
npm run dev
```
Frontend will run on: http://localhost:5174

## 🔐 Login Credentials

### Company Accounts
| Company ID | Password | Role | Company Name |
|------------|----------|------|--------------|
| COMP001 | password | company | ABC Corporation |
| COMP002 | password | company | Tech Solutions Ltd |

### Vendor Accounts
| Company ID | Password | Role | Company Name |
|------------|----------|------|--------------|
| VEND001 | password | vendor | City Cabs |
| VEND002 | password | vendor | Metro Taxi |
| VEND003 | password | vendor | Premium Cabs |

## 🎯 Features

### Company Dashboard
- 📊 **Dashboard**: View booking statistics
- 🚖 **Employee Booking**: Book cabs for employees
- 📋 **All Bookings**: View all employee bookings
- 🧾 **Invoices**: Manage billing and invoices

### Vendor Dashboard
- 📊 **Dashboard**: View vendor statistics
- 📋 **All Bookings**: View all bookings
- 🚖 **Live Requests**: Handle incoming booking requests
- 👥 **Drivers**: Manage driver information
- 🚗 **Vehicles**: Manage vehicle fleet
- 📝 **Manual Booking**: Create manual bookings
- 🌐 **Open Market**: View open market bookings
- 🧾 **Invoices**: Manage billing and invoices

## 🔧 Troubleshooting

### Common Issues

#### 1. Login 401 Error
**Problem**: Getting "Unauthorized" error when logging in
**Solution**: 
- Use the correct credentials from the table above
- Ensure backend server is running on port 3001
- Check that database is properly set up

#### 2. Port Already in Use
**Problem**: "EADDRINUSE: address already in use :::3001"
**Solution**:
```bash
# Kill the process using port 3001
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

#### 3. Database Connection Error
**Problem**: "Database connection failed"
**Solution**:
- Ensure MySQL is running
- Check database credentials in `backend/server.js`
- Verify database `cab_dash` exists

#### 4. Frontend Not Loading
**Problem**: Frontend shows blank page or errors
**Solution**:
- Ensure both backend and frontend are running
- Check browser console for errors
- Verify API endpoints are accessible

### API Endpoints

#### Authentication
- `POST /login` - User login
- `POST /signup` - User registration

#### Company Endpoints
- `GET /company/booking-stats` - Get booking statistics
- `POST /company/emp-book` - Create employee booking
- `GET /company/employee-bookings` - Get employee bookings
- `GET /company/invoices` - Get company invoices

#### Vendor Endpoints
- `GET /bookings` - Get all bookings
- `GET /live-requests` - Get pending bookings
- `GET /drivers` - Get drivers list
- `POST /drivers` - Add driver
- `PUT /drivers/:id` - Update driver
- `DELETE /drivers/:id` - Delete driver
- `GET /vehicles` - Get vehicles list
- `POST /vehicles` - Add vehicle
- `PUT /vehicles/:id` - Update vehicle
- `DELETE /vehicles/:id` - Delete vehicle
- `POST /vendor-dashboard/manual-bookings` - Create manual booking
- `GET /open-market` - Get open market bookings
- `GET /invoices` - Get vendor invoices

## 🛠️ Development

### Project Structure
```
dash_cab/
├── backend/
│   ├── server.js          # Main backend server
│   ├── package.json       # Backend dependencies
│   └── setup-database.sql # Database schema
├── frontend/
│   └── dash_cab/
│       ├── src/
│       │   ├── components/    # Reusable components
│       │   ├── company/       # Company pages
│       │   ├── vendor/        # Vendor pages
│       │   ├── login.jsx      # Login page
│       │   └── App.jsx        # Main app component
│       └── package.json       # Frontend dependencies
└── README.md
```

### Adding New Features

1. **Backend**: Add new routes in `backend/server.js`
2. **Frontend**: Create new components in appropriate folders
3. **Database**: Update schema in `setup-database.sql`

### Testing the System

1. **Login as Company**:
   - Use COMP001/password/company
   - Test employee booking functionality
   - Check booking statistics

2. **Login as Vendor**:
   - Use VEND001/password/vendor
   - Test live requests handling
   - Manage drivers and vehicles

3. **Complete Flow**:
   - Company creates booking
   - Vendor sees booking in live requests
   - Vendor accepts/declines booking
   - Check booking status updates

## 🐛 Debug Mode

To enable debug logging, add this to your browser console:
```javascript
localStorage.setItem('debug', 'true');
```

## 📞 Support

If you encounter any issues:
1. Check the browser console for errors
2. Verify both servers are running
3. Ensure database is properly set up
4. Use the correct login credentials

## 🎉 Success Indicators

✅ **System is working when**:
- Login page loads without errors
- You can log in with demo credentials
- Dashboard shows statistics
- Navigation between pages works
- API calls return data
- No console errors in browser

---

**Happy Coding! 🚗💨** 
=======
# Cab_Dashboard
>>>>>>> 08313f9ff08e16dc79a1d6ed5f733cb39c5d1dbb
