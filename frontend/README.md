# Recipe Book

A full stack app: React (Vite) frontend, Node + Express backend, Supabase database.

## Live links
- App: https://YOUR-APP.vercel.app
- API: https://YOUR-API.onrender.com/api/recipes

## Run it locally
1. Create a Supabase project and run `supabase/schema.sql` in the SQL Editor.
2. Backend:
   - `cd backend`
   - copy `.env.example` to `.env` and fill in the real values
   - `npm install` then `npm run dev`
3. Frontend:
   - `cd frontend`
   - copy `.env.example` to `.env`
   - `npm install` then `npm run dev`
4. Open http://localhost:5173

## API
| Method | Path | Description |
|---|---|---|
| GET | /api/recipes | list (?cuisine=, ?search=) |
| GET | /api/recipes/:id | one recipe |
| POST | /api/recipes | create |
| PATCH | /api/recipes/:id | update some fields |
| DELETE | /api/recipes/:id | delete |