const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  googleId: { type: String, index: true },
  name: String,
  email: { type: String, index: true },
  picture: String,
}, { timestamps: true });
module.exports = mongoose.models.User || mongoose.model('User', UserSchema);
