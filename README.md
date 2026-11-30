# Personal Portfolio (Express + MongoDB)

## Structure
- `Farhan/` frontend (HTML, CSS, JS)
- `server.js` Express API + static hosting
- `seed.js` inserts sample projects
- `vercel.json` Vercel deployment config

## Run locally
1. Create a free MongoDB Atlas cluster. Add a database user and allow network access (0.0.0.0/0 for testing).
2. `cp .env.example .env` and fill in `MONGODB_URI` and `ADMIN_KEY`.
3. `npm install`
4. `npm run seed` (optional sample data)
5. `npm run dev` then open http://localhost:3000

## API
| Method | Route | Auth |
|---|---|---|
| GET | /api/projects | public |
| POST | /api/contact | public |
| POST | /api/projects | x-admin-key |
| PUT/DELETE | /api/projects/:id | x-admin-key |
| GET | /api/messages | x-admin-key |

Add a project:
curl -X POST http://localhost:3000/api/projects -H "Content-Type: application/json" -H "x-admin-key: YOUR_KEY" -d '{"title":"My App","description":"What it does","techStack":["React"],"githubUrl":"https://github.com/you/app"}'

## Deploy (Vercel)
1. Push to GitHub.
2. Import the repo on vercel.com. No build command is needed.
3. Add env vars `MONGODB_URI` and `ADMIN_KEY` in Project Settings.
4. Deploy. In Atlas, make sure Network Access allows 0.0.0.0/0 (Vercel IPs change).

(Render or Railway also work: build `npm install`, start `npm start`, same env vars.)
