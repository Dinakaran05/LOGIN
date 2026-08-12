const mongoose = require('mongoose');
require('dotenv').config();

if (!process.env.MONGODB_URI) {
  console.warn(
    '\n⚠️  MONGODB_URI is not set. Copy .env.example to .env and paste in your ' +
      'MongoDB connection link (from Atlas, or a local mongodb:// URI).\n'
  );
}

async function connectDB() {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');
}

module.exports = { connectDB };
