require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Models ----------
const Project = mongoose.model('Project', new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  techStack: [String],
  githubUrl: String,
  liveUrl: String,
  featured: { type: Boolean, default: false }
}, { timestamps: true }));

const Message = mongoose.model('Message', new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  message: { type: String, required: true, maxlength: 2000 }
}, { timestamps: true }));

// ---------- DB connection (cached, works on serverless too) ----------
let conn;
app.use('/api', async (req, res, next) => {
  try {
    conn = conn || mongoose.connect(process.env.MONGODB_URI);
    await conn;
    next();
  } catch (e) {
    conn = null;
    res.status(500).json({ error: 'Database connection failed' });
  }
});

const wrap = fn => (req, res) => fn(req, res).catch(e => res.status(400).json({ error: e.message }));
const admin = (req, res, next) =>
  process.env.ADMIN_KEY && req.get('x-admin-key') === process.env.ADMIN_KEY
    ? next() : res.status(401).json({ error: 'Unauthorized' });

// ---------- Public API ----------
app.get('/api/projects', wrap(async (req, res) => {
  res.json(await Project.find().sort({ featured: -1, createdAt: -1 }));
}));

app.post('/api/contact', wrap(async (req, res) => {
  const { name, email, message } = req.body;
  if (!/^\S+@\S+\.\S+$/.test(email || '')) throw new Error('Valid email required');
  await Message.create({ name, email, message });
  res.status(201).json({ ok: true });
}));

// ---------- Admin API (send header x-admin-key) ----------
app.post('/api/projects', admin, wrap(async (req, res) => res.status(201).json(await Project.create(req.body))));
app.put('/api/projects/:id', admin, wrap(async (req, res) =>
  res.json(await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }))));
app.delete('/api/projects/:id', admin, wrap(async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
}));
app.get('/api/messages', admin, wrap(async (req, res) => res.json(await Message.find().sort({ createdAt: -1 }))));

// ---------- Start ----------
if (require.main === module) {
  app.listen(process.env.PORT || 3000, () => console.log('Running on http://localhost:' + (process.env.PORT || 3000)));
}
module.exports = app;
