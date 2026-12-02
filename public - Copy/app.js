const SKILLS = ['Python', 'JavaScript', 'HTML/CSS', 'Node.js', 'Express', 'MongoDB', 'Machine Learning', 'Git'];

document.getElementById('year').textContent = new Date().getFullYear();
const skillList = document.getElementById('skillList');
SKILLS.forEach(s => { const li = document.createElement('li'); li.textContent = s; skillList.appendChild(li); });

function el(tag, text, cls) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}

function link(label, href) {
  const a = el('a', label);
  a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
  return a;
}

async function loadProjects() {
  const grid = document.getElementById('projectGrid');
  try {
    const res = await fetch('/api/projects');
    if (!res.ok) throw new Error();
    const projects = await res.json();
    grid.replaceChildren();
    if (!projects.length) { grid.appendChild(el('p', 'No projects yet.', 'muted')); return; }
    projects.forEach(p => {
      const card = el('article', null, 'card');
      card.appendChild(el('h3', p.title));
      card.appendChild(el('p', p.description));
      const tags = el('div', null, 'tags');
      (p.techStack || []).forEach(t => tags.appendChild(el('span', t, 'tag')));
      card.appendChild(tags);
      const links = el('div', null, 'links');
      if (p.githubUrl) links.appendChild(link('GitHub', p.githubUrl));
      if (p.liveUrl) links.appendChild(link('Live', p.liveUrl));
      card.appendChild(links);
      grid.appendChild(card);
    });
  } catch {
    grid.replaceChildren(el('p', 'Could not load projects.', 'muted'));
  }
}

document.getElementById('contactForm').addEventListener('submit', async e => {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  status.textContent = 'Sending…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(e.target)))
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    status.textContent = 'Thanks! Your message was sent.';
    e.target.reset();
  } catch (err) {
    status.textContent = 'Failed: ' + (err.message || 'try again later');
  }
});

loadProjects();
