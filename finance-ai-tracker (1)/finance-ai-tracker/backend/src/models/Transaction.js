const mongoose = require('mongoose');
const TransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  description: String,
  category: { type: String, index: true },
  amount: Number,
  type: { type: String, enum: ['Income','Expense'] },
  date: { type: Date, default: Date.now },
}, { timestamps: true });
module.exports = mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);
