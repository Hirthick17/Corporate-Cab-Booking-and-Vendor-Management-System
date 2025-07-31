const mysql = require('mysql');

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password123',
  database: 'cab_dash'
});

db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed:', err.stack);
    return;
  }
  console.log('✅ Connected to MySQL as ID', db.threadId);
  
  // Test query to check if cab_data table exists and has data
  const testQuery = "SELECT * FROM cab_data LIMIT 5";
  db.query(testQuery, (err, results) => {
    if (err) {
      console.error('❌ Error querying cab_data table:', err);
      console.log('💡 Make sure you have run the setup-database.sql script');
    } else {
      console.log('✅ cab_data table found with', results.length, 'records');
      console.log('Sample data:', results);
    }
    
    db.end();
  });
}); 