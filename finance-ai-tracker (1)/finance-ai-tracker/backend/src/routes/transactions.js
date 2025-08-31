  const express = require('express');
  const auth = require('../middleware/auth');
  const Transaction = require('../models/Transaction');
  const OpenAI = require('openai');

  const router = express.Router();

  function regexParse(text) {
    // Very simple fallback parser: finds amount and guesses category
    const amountMatch = text.match(/\$?\s*([0-9]+(?:\.[0-9]{1,2})?)/);
    const amount = amountMatch ? parseFloat(amountMatch[1]) : null;
    const lower = text.toLowerCase();
    let category = 'Other';
    if (/(salary|payroll|paid)/.test(lower)) category = 'Income';
    else if (/(coffee|starbucks|food|dinner|lunch|restaurant)/.test(lower)) category = 'Food';
    else if (/(gas|fuel|petrol|shell)/.test(lower)) category = 'Gas';
    else if (/(grocery|whole foods|supermarket)/.test(lower)) category = 'Groceries';
    else if (/(amazon|electronics|watch|phone)/.test(lower)) category = 'Electronics';
    const type = (/(salary|income|paid)/.test(lower)) ? 'Income' : 'Expense';
    return { amount, category, description: text, type, confidence: 0.5 };
  }

  async function aiParse(text) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return regexParse(text);
    try {
      const openai = new OpenAI({ apiKey });
      const prompt = `Extract amount (number), category, description, and type (Income or Expense) from: "${text}". 
Return JSON with keys: amount, category, description, type.`;
      const resp = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0
      });
      const content = resp.choices?.[0]?.message?.content || '';
      const json = JSON.parse(content.match(/\{[\s\S]*\}/)[0]);
      return { ...json, confidence: 0.9 };
    } catch (e) {
      return regexParse(text);
    }
  }

  // POST /api/transactions/parse
  router.post('/parse', auth, async (req, res) => {
    const { text } = req.body;
    if (!text) return res.status(400).json({ error: 'text is required' });
    const parsed = await aiParse(text);
    res.json(parsed);
  });

  // CRUD with filters
  router.post('/', auth, async (req, res) => {
    const data = req.body;
    const tx = await Transaction.create({ ...data, userId: req.user.uid });
    res.json(tx);
  });

  router.get('/', auth, async (req, res) => {
    const { category, type, from, to, q } = req.query;
    const filter = { userId: req.user.uid };
    if (category) filter.category = category;
    if (type) filter.type = type;
    if (from || to) filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
    if (q) filter.description = { $regex: q, $options: 'i' };
    const items = await Transaction.find(filter).sort({ date: -1 }).lean();
    res.json(items);
  });

  router.put('/:id', auth, async (req, res) => {
    const { id } = req.params;
    const updated = await Transaction.findOneAndUpdate({ _id: id, userId: req.user.uid }, req.body, { new: true });
    res.json(updated);
  });

  router.delete('/:id', auth, async (req, res) => {
    const { id } = req.params;
    await Transaction.deleteOne({ _id: id, userId: req.user.uid });
    res.json({ status: 'deleted' });
  });

  module.exports = router;
