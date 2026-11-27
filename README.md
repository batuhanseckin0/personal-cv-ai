# Personal CV Website + Grounded AI Assistant

A single-service Next.js (TypeScript + Tailwind CSS) personal CV website with a print-ready resume layout and a streaming AI chatbot grounded in your CV data, configured for Render deployment.

## Customize Your CV

Edit `src/data/cv.ts` with your real experience, projects, skills, education, links, and starter questions. Both the webpage and the AI assistant read directly from this file.

## Local Development

1. Copy `.env.example` to `.env.local` and set your LLM API key:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:3000`.

## Verification Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Deploy to Render

1. Ensure `notes.txt` and `.env*` remain excluded by `.gitignore`.
2. Push this repository to GitHub.
3. In Render, create a **Blueprint** (using `render.yaml`) or a **Web Service** connected to your repo:
   - Build Command: `npm ci && npm run build`
   - Start Command: `npm run start`
   - Health Check Path: `/api/health`
4. Set `LLM_API_KEY` (and optionally `ALLOWED_ORIGIN`) in the Render Dashboard environment variables.
