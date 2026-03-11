require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI;

console.log('🔍 Testing MongoDB Connection...\n');
console.log('Connection String:', MONGODB_URI ? MONGODB_URI.substring(0, 30) + '...' : '❌ NOT FOUND');
console.log('\nAttempting to connect...\n');

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 5000,
})
.then(() => {
  console.log('✅ SUCCESS! MongoDB connected!\n');
  console.log('Database name:', mongoose.connection.db.databaseName);
  mongoose.disconnect();
  console.log('\nConnection closed.');
  process.exit(0);
})
.catch((error) => {
  console.error('❌ FAILED to connect to MongoDB\n');
  console.error('Error:', error.message);
  console.error('\nPossible issues:');
  console.error('1. Internet connection required (MongoDB Atlas is in the cloud)');
  console.error('2. Wrong username/password in connection string');
  console.error('3. IP address not whitelisted in MongoDB Atlas');
  console.error('4. Cluster might be paused/stopped');
  console.error('\nFix steps:');
  console.error('- Check your internet connection');
  console.error('- Go to https://cloud.mongodb.com and verify cluster is running');
  console.error('- Whitelist your IP: Network Access → Add IP Address → Allow Anywhere (0.0.0.0/0)');
  console.error('- Verify credentials in .env.local match your Atlas account');
  process.exit(1);
});
