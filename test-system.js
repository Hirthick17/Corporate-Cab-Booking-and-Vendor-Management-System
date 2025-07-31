const axios = require('axios');

async function testSystem() {
  console.log('🧪 Testing Cab Dashboard System...\n');

  // Test 1: Backend Server
  console.log('1️⃣ Testing Backend Server...');
  try {
    const response = await axios.get('http://localhost:3001');
    console.log('✅ Backend server is running');
  } catch (error) {
    console.log('❌ Backend server is not running');
    console.log('   Please start the backend: cd backend && npm start');
    return;
  }

  // Test 2: Database Connection
  console.log('\n2️⃣ Testing Database Connection...');
  try {
    const response = await axios.post('http://localhost:3001/login', {
      company_id: 'COMP001',
      password: 'password',
      role: 'company'
    });
    console.log('✅ Database connection is working');
    console.log('✅ Login system is functional');
  } catch (error) {
    console.log('❌ Database connection failed');
    console.log('   Please check your MySQL database');
    return;
  }

  // Test 3: API Endpoints
  console.log('\n3️⃣ Testing API Endpoints...');
  try {
    const token = 'test-token';
    const endpoints = [
      '/bookings',
      '/drivers', 
      '/vehicles',
      '/live-requests'
    ];

    for (const endpoint of endpoints) {
      try {
        await axios.get(`http://localhost:3001${endpoint}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        console.log(`✅ ${endpoint} endpoint accessible`);
      } catch (error) {
        if (error.response?.status === 401) {
          console.log(`✅ ${endpoint} endpoint protected (requires auth)`);
        } else {
          console.log(`❌ ${endpoint} endpoint failed`);
        }
      }
    }
  } catch (error) {
    console.log('❌ API endpoints test failed');
  }

  // Test 4: Frontend Check
  console.log('\n4️⃣ Testing Frontend...');
  try {
    const response = await axios.get('http://localhost:5174');
    console.log('✅ Frontend server is running');
  } catch (error) {
    console.log('❌ Frontend server is not running');
    console.log('   Please start the frontend: cd frontend/dash_cab && npm run dev');
  }

  console.log('\n🎉 System Test Complete!');
  console.log('\n📋 Next Steps:');
  console.log('1. Open http://localhost:5174 in your browser');
  console.log('2. Use demo credentials to login:');
  console.log('   - Company: COMP001 / password / company');
  console.log('   - Vendor: VEND001 / password / vendor');
  console.log('3. Test the booking flow between company and vendor');
}

testSystem().catch(console.error); 