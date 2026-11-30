require('dotenv').config();
const mongoose = require('mongoose');
(async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  const Project = mongoose.model('Project', new mongoose.Schema({
    title: String, description: String, techStack: [String], githubUrl: String, liveUrl: String, featured: Boolean
  }, { timestamps: true }));
  await Project.deleteMany({});
  await Project.insertMany([
    { title: 'Apna Guide', description: 'Smart local guide web app.', techStack: ['HTML', 'CSS', 'JavaScript'], githubUrl: 'https://github.com/', featured: true },
    { title: 'A* Pathfinding Visualizer', description: 'Visualises BFS, DFS and A* search.', techStack: ['Python', 'AI'], githubUrl: 'https://github.com/' },
    { title: 'Fuzzy Controller', description: 'Fuzzy logic based controller simulation.', techStack: ['Python', 'Fuzzy Logic'], githubUrl: 'https://github.com/' }
  ]);
  console.log('Seeded'); process.exit(0);
})();
