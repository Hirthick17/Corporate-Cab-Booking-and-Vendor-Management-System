const axios = require('axios');

// Test login with sample credentials
async function testLogin() {
  try {
    console.log('🧪 Testing login endpoint...');
    
    // Using the correct password that matches the hash in database
    const testCredentials = {
      company_id: 'COMP001',
      password: 'password',  // This is the actual password that was hashed
      role: 'company'
    };
    
    console.log('📤 Sending request with:', testCredentials);
    
    const response = await axios.post('http://localhost:3001/login', testCredentials);
    
    console.log('✅ Login successful!');
    console.log('📥 Response:', response.data);
    
  } catch (error) {
    console.error('❌ Login failed:', error.response?.data || error.message);
    console.log('🔍 Status:', error.response?.status);
  }
}

testLogin(); 