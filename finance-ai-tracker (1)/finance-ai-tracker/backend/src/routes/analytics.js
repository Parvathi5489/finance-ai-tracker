const express = require('express');
const auth = require('../middleware/auth');
const Transaction = require('../models/Transaction');
const router = express.Router();

router.get('/summary', auth, async (req, res) => {
  const userId = req.user.uid;
  const all = await Transaction.find({ userId }).lean();
  const income = all.filter(t => t.type === 'Income').reduce((s,t)=>s+t.amount,0);
  const expenses = all.filter(t => t.type === 'Expense').reduce((s,t)=>s+t.amount,0);
  res.json({ income, expenses, savings: income - expenses });
});

router.get('/categories', auth, async (req, res) => {
  const userId = req.user.uid;
  const agg = await Transaction.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(userId) } },
    { $group: { _id: '$category', total: { $sum: '$amount' } } },
    { $project: { _id: 0, category: '$_id', total: 1 } }
  ]);
  res.json(agg);
});

router.get('/trends', auth, async (req, res) => {
  const userId = req.user.uid;
  const agg = await Transaction.aggregate([
    { $match: { userId: require('mongoose').Types.ObjectId.createFromHexString(userId) } },
    { $group: { _id: { $dateToString: { format: '%Y-%m', date: '$date' } }, total: { $sum: '$amount' } } },
    { $project: { _id: 0, month: '$_id', total: 1 } },
    { $sort: { month: 1 } }
  ]);
  res.json(agg);
});

module.exports = router;
