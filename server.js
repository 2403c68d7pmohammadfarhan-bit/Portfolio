require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
app.use(express.json({ limit: '50kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// ---------- Frontend (embedded so no folder upload is needed) ----------
const PAGES = {
  '/': ['text/html', "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Mohammad Farhan | Portfolio</title>\n  <meta name=\"description\" content=\"Personal portfolio of Mohammad Farhan, CSE (AIML) student.\">\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <header class=\"nav\">\n    <a href=\"#home\" class=\"logo\">MF</a>\n    <nav><a href=\"#about\">About</a><a href=\"#skills\">Skills</a><a href=\"#projects\">Projects</a><a href=\"#contact\">Contact</a></nav>\n  </header>\n\n  <main>\n    <section id=\"home\" class=\"hero\">\n      <p class=\"eyebrow\">Hello, I'm</p>\n      <h1>Mohammad Farhan</h1>\n      <p class=\"sub\">CSE (AI &amp; ML) student building things with code and data.</p>\n      <a class=\"btn\" href=\"#projects\">View my work</a>\n    </section>\n\n    <section id=\"about\">\n      <h2>About</h2>\n      <p>I'm a third-year CSE (AI &amp; ML) student who enjoys building full-stack web apps and exploring AI. I've worked on projects like Apna Guide and AI search and fuzzy logic experiments, and I'm learning to build and deploy real products.</p>\n    </section>\n\n    <section id=\"skills\">\n      <h2>Skills</h2>\n      <ul class=\"chips\" id=\"skillList\"></ul>\n    </section>\n\n    <section id=\"projects\">\n      <h2>Projects</h2>\n      <div class=\"grid\" id=\"projectGrid\"><p class=\"muted\">Loading projects\u2026</p></div>\n    </section>\n\n    <section id=\"contact\">\n      <h2>Contact</h2>\n      <form id=\"contactForm\">\n        <input name=\"name\" placeholder=\"Your name\" required>\n        <input name=\"email\" type=\"email\" placeholder=\"Your email\" required>\n        <textarea name=\"message\" rows=\"5\" placeholder=\"Message\" maxlength=\"2000\" required></textarea>\n        <button class=\"btn\" type=\"submit\">Send</button>\n        <p id=\"formStatus\" class=\"muted\" role=\"status\"></p>\n      </form>\n    </section>\n  </main>\n\n  <footer><p>\u00a9 <span id=\"year\"></span> Mohammad Farhan</p></footer>\n  <script src=\"app.js\"></script>\n</body>\n</html>\n"],
  '/index.html': ['text/html', "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Mohammad Farhan | Portfolio</title>\n  <meta name=\"description\" content=\"Personal portfolio of Mohammad Farhan, CSE (AIML) student.\">\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>\n<body>\n  <header class=\"nav\">\n    <a href=\"#home\" class=\"logo\">MF</a>\n    <nav><a href=\"#about\">About</a><a href=\"#skills\">Skills</a><a href=\"#projects\">Projects</a><a href=\"#contact\">Contact</a></nav>\n  </header>\n\n  <main>\n    <section id=\"home\" class=\"hero\">\n      <p class=\"eyebrow\">Hello, I'm</p>\n      <h1>Mohammad Farhan</h1>\n      <p class=\"sub\">CSE (AI &amp; ML) student building things with code and data.</p>\n      <a class=\"btn\" href=\"#projects\">View my work</a>\n    </section>\n\n    <section id=\"about\">\n      <h2>About</h2>\n      <p>I'm a third-year CSE (AI &amp; ML) student who enjoys building full-stack web apps and exploring AI. I've worked on projects like Apna Guide and AI search and fuzzy logic experiments, and I'm learning to build and deploy real products.</p>\n    </section>\n\n    <section id=\"skills\">\n      <h2>Skills</h2>\n      <ul class=\"chips\" id=\"skillList\"></ul>\n    </section>\n\n    <section id=\"projects\">\n      <h2>Projects</h2>\n      <div class=\"grid\" id=\"projectGrid\"><p class=\"muted\">Loading projects\u2026</p></div>\n    </section>\n\n    <section id=\"contact\">\n      <h2>Contact</h2>\n      <form id=\"contactForm\">\n        <input name=\"name\" placeholder=\"Your name\" required>\n        <input name=\"email\" type=\"email\" placeholder=\"Your email\" required>\n        <textarea name=\"message\" rows=\"5\" placeholder=\"Message\" maxlength=\"2000\" required></textarea>\n        <button class=\"btn\" type=\"submit\">Send</button>\n        <p id=\"formStatus\" class=\"muted\" role=\"status\"></p>\n      </form>\n    </section>\n  </main>\n\n  <footer><p>\u00a9 <span id=\"year\"></span> Mohammad Farhan</p></footer>\n  <script src=\"app.js\"></script>\n</body>\n</html>\n"],
  '/style.css': ['text/css', ":root { --bg:#fafafa; --fg:#1b1b1f; --muted:#6b6b76; --card:#fff; --accent:#4f46e5; --line:#e4e4ea; }\n@media (prefers-color-scheme: dark) {\n  :root { --bg:#0f1014; --fg:#ececf1; --muted:#9a9aa6; --card:#181a21; --accent:#818cf8; --line:#2a2d38; }\n}\n* { box-sizing: border-box; }\nhtml { scroll-behavior: smooth; }\nbody { margin:0; font-family: system-ui, -apple-system, \"Segoe UI\", sans-serif; background:var(--bg); color:var(--fg); line-height:1.6; }\nsection { max-width:960px; margin:0 auto; padding:72px 20px; }\nh1 { font-size:clamp(2.4rem,7vw,4rem); margin:.2em 0; }\nh2 { margin:0 0 24px; }\n.nav { position:sticky; top:0; display:flex; justify-content:space-between; align-items:center; padding:14px 24px; background:var(--bg); border-bottom:1px solid var(--line); z-index:10; }\n.nav a { color:var(--fg); text-decoration:none; margin-left:18px; }\n.logo { font-weight:700; margin-left:0 !important; color:var(--accent) !important; }\n.hero { padding-top:120px; }\n.eyebrow, .muted { color:var(--muted); }\n.btn { display:inline-block; background:var(--accent); color:#fff; border:0; padding:10px 22px; border-radius:8px; text-decoration:none; font-size:1rem; cursor:pointer; }\n.chips { list-style:none; padding:0; display:flex; flex-wrap:wrap; gap:10px; }\n.chips li, .tag { background:var(--card); border:1px solid var(--line); border-radius:999px; padding:4px 14px; font-size:.9rem; }\n.grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(260px,1fr)); gap:20px; }\n.card { background:var(--card); border:1px solid var(--line); border-radius:12px; padding:20px; display:flex; flex-direction:column; gap:10px; }\n.card h3 { margin:0; }\n.card .tags { display:flex; flex-wrap:wrap; gap:6px; }\n.card .links a { color:var(--accent); margin-right:14px; }\nform { display:grid; gap:12px; max-width:520px; }\ninput, textarea { padding:10px 12px; border-radius:8px; border:1px solid var(--line); background:var(--card); color:var(--fg); font:inherit; }\nfooter { text-align:center; padding:30px; color:var(--muted); border-top:1px solid var(--line); }\n"],
  '/app.js': ['application/javascript', "const SKILLS = ['Python', 'JavaScript', 'HTML/CSS', 'Node.js', 'Express', 'MongoDB', 'Machine Learning', 'Git'];\n\ndocument.getElementById('year').textContent = new Date().getFullYear();\nconst skillList = document.getElementById('skillList');\nSKILLS.forEach(s => { const li = document.createElement('li'); li.textContent = s; skillList.appendChild(li); });\n\nfunction el(tag, text, cls) {\n  const e = document.createElement(tag);\n  if (text) e.textContent = text;\n  if (cls) e.className = cls;\n  return e;\n}\n\nfunction link(label, href) {\n  const a = el('a', label);\n  a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';\n  return a;\n}\n\nasync function loadProjects() {\n  const grid = document.getElementById('projectGrid');\n  try {\n    const res = await fetch('/api/projects');\n    if (!res.ok) throw new Error();\n    const projects = await res.json();\n    grid.replaceChildren();\n    if (!projects.length) { grid.appendChild(el('p', 'No projects yet.', 'muted')); return; }\n    projects.forEach(p => {\n      const card = el('article', null, 'card');\n      card.appendChild(el('h3', p.title));\n      card.appendChild(el('p', p.description));\n      const tags = el('div', null, 'tags');\n      (p.techStack || []).forEach(t => tags.appendChild(el('span', t, 'tag')));\n      card.appendChild(tags);\n      const links = el('div', null, 'links');\n      if (p.githubUrl) links.appendChild(link('GitHub', p.githubUrl));\n      if (p.liveUrl) links.appendChild(link('Live', p.liveUrl));\n      card.appendChild(links);\n      grid.appendChild(card);\n    });\n  } catch {\n    grid.replaceChildren(el('p', 'Could not load projects.', 'muted'));\n  }\n}\n\ndocument.getElementById('contactForm').addEventListener('submit', async e => {\n  e.preventDefault();\n  const status = document.getElementById('formStatus');\n  status.textContent = 'Sending\u2026';\n  try {\n    const res = await fetch('/api/contact', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify(Object.fromEntries(new FormData(e.target)))\n    });\n    const data = await res.json();\n    if (!res.ok) throw new Error(data.error);\n    status.textContent = 'Thanks! Your message was sent.';\n    e.target.reset();\n  } catch (err) {\n    status.textContent = 'Failed: ' + (err.message || 'try again later');\n  }\n});\n\nloadProjects();\n"]
};
app.get(Object.keys(PAGES), (req, res) => {
  const [type, body] = PAGES[req.path];
  res.type(type).send(body);
});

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
