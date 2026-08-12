const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    // We generate our own short id (see makeId() in server.js) instead of
    // relying on MongoDB's default _id, so the shape of the "public user"
    // object sent to the frontend stays identical to the SQL versions of
    // this project (id/name/email) — nothing else in the app had to change.
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

module.exports = mongoose.model('User', userSchema);
