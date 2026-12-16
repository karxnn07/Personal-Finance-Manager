# FinTrack frontend

## Run locally

```sh
npm install
npm run dev
```

The local API defaults to `http://localhost:8081`. To use another backend,
create a `.env.local` file in this directory:

```dotenv
VITE_API_BASE_URL=https://your-backend.example.com
```

The backend base URL should not include `/api/v1`; the frontend adds that path.

## Deploy to Vercel

1. Import the repository into Vercel.
2. Set **Root Directory** to `frontend`.
3. Use the Vite framework preset, with build command `npm run build` and output
   directory `dist`.
4. In Vercel under **Settings → Environment Variables**, set
   `VITE_API_BASE_URL` to `https://fintrack-backend-ft4q.onrender.com` for the
   Production environment. `.env.example` contains this URL for reference.
5. Deploy. Redeploy after changing environment variables.

`vercel.json` sends client-side routes to the Vite entry page, so routes such
as `/transactions` and `/categories` work when opened or refreshed directly.

The backend must be running and allow requests from your Vercel deployment
origin. The current backend CORS configuration allows Vercel-hosted domains;
if you use a custom domain, add that origin to the backend CORS allowlist too.
