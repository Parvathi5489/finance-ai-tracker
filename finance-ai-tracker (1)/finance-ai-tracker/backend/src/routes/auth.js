const express = require('express');
const { OAuth2Client } = require('google-auth-library');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function verifyGoogle(idToken) {
  const ticket = await client.verifyIdToken({
    idToken,
    audience: process.env.GOOGLE_CLIENT_ID,
  });
  const payload = ticket.getPayload();
  return payload; // contains sub (googleId), name, email, picture
}

router.post('/google', async (req, res) => {
  try {
    const { idToken } = req.body;
    if (!idToken) return res.status(400).json({ error: 'idToken required' });

    let payload;
    try {
      payload = await verifyGoogle(idToken);
    } catch (e) {
      return res.status(401).json({ error: 'Google token invalid', details: e.message });
    }

    const { sub: googleId, name, email, picture } = payload;
    let user = await User.findOne({ googleId });
    if (!user) {
      user = await User.create({ googleId, name, email, picture });
    }

    const token = jwt.sign({ uid: user._id, email: user.email }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, picture: user.picture } });
  } catch (e) {
    res.status(500).json({ error: 'Auth failed', details: e.message });
  }
});

router.post('/refresh', auth, async (req, res) => {
  const token = jwt.sign({ uid: req.user.uid, email: req.user.email }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '7d' });
  res.json({ token });
});

router.post('/logout', (_req, res) => {
  // client should delete token; server is stateless in this simple example
  res.json({ status: 'ok' });
});

router.get('/profile', auth, async (req, res) => {
  const user = await User.findById(req.user.uid).lean();
  res.json({ user });
});

module.exports = router;
