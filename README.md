# FuturaX Interactive Labs — React + MongoDB

React frontend, Express API, MongoDB database — connected via a
**connection string** (the "link" you get from MongoDB Atlas).

## 1. Get a database link

1. Go to mongodb.com/atlas and create a free account (the free "M0" tier
   is enough for this project).
2. Create a cluster, then create a database user (username + password) —
   Atlas will prompt you for this during setup.
3. Under Network Access, allow your current IP (or `0.0.0.0/0` for "allow
   from anywhere," fine for development).
4. Click "Connect" → "Drivers" and copy the connection string. It looks
   like:

```
mongodb+srv://<username>:<password>@<cluster-url>/futurax?retryWrites=true&w=majority
```

Replace `<username>` and `<password>` with the database user you created
(not your Atlas login).

## 2. Configure the server

```bash
cd server
npm install
cp .env.example .env
```

Paste your connection string into `MONGODB_URI` in `.env`, and set a
random `SESSION_SECRET`.

## 3. Run both halves

```bash
# Terminal 1 — API server
cd server
npm run dev
```

```bash
# Terminal 2 — React frontend
npm install
npm run dev
```

Open the frontend URL (usually http://localhost:5173). Registering writes
a real document to your MongoDB `users` collection — check it in Atlas
under Database → Browse Collections.

## What's in the backend

- `server/models/User.js` — the Mongoose schema: `id`, `name`, `email`
  (unique), `passwordHash`, plus automatic `createdAt`/`updatedAt`
- `server/db.js` — connects to MongoDB via `MONGODB_URI` using
  `mongoose.connect()`
- `server/server.js` — same API shape as before (`/api/register`,
  `/api/login`, `/api/logout`, `/api/me`), now querying MongoDB through
  the `User` model instead of SQL

## Testing note

Unlike the earlier PostgreSQL version, I couldn't run a live end-to-end
test against a real MongoDB here — MongoDB isn't installable via Ubuntu's
package manager anymore (license change a few years back), and I don't
have network access to download the official MongoDB binary in this
sandboxed environment. What I did verify:

- Every file passes a Node.js syntax check (no typos, no broken imports)
- The exact register/login logic from `server.js` was run against a fake
  in-memory stand-in for the `User` model — duplicate-email rejection,
  wrong-password rejection, and successful register/login all passed

The one part that's genuinely untested is the real network round-trip to
MongoDB Atlas itself. If anything goes wrong once you plug in your actual
`MONGODB_URI`, paste me the terminal error and I'll fix it — the most
likely culprits would be a typo'd connection string or an IP not yet
whitelisted in Atlas's Network Access settings.

## Deploying

- The frontend (`npm run build`) is static — deploy anywhere static files
  work (Vercel, Netlify, etc).
- The API server needs to run somewhere that stays alive (Render, Railway,
  Fly.io) — not Vercel serverless functions.
- Set `CLIENT_ORIGIN` in the server's `.env` to your deployed frontend's
  real URL, and point the frontend's `VITE_API_BASE` env var at your
  deployed API's URL.
- Set `NODE_ENV=production` on the server so cookies require HTTPS.
- In Atlas's Network Access, make sure your deployed server's IP (or
  `0.0.0.0/0`) is allowed to connect.
