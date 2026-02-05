const mongoose = require('mongoose');

async function connectDatabase(uri) {
  if (!uri) {
    console.warn('MONGODB_URI not set. Running without DB connection.');
    return;
  }
  await mongoose.connect(uri);
  console.log('Connected to MongoDB');
}

module.exports = { connectDatabase };
