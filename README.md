# AI VIDEO STUDIO

Arabic RTL Next.js starter app for text-to-video and image-to-video workflows.

## Run locally
1. Install Node.js 20 or newer.
2. Run `npm install`
3. Copy `.env.example` to `.env.local`
4. Run `npm run dev`
5. Open http://localhost:3000

## Deploy to Vercel
1. Upload this project to a GitHub repository.
2. Import that repository at https://vercel.com/new
3. Deploy.
4. Add provider credentials in Vercel Project Settings > Environment Variables.

## Important: video engine connection
The UI and server endpoint are scaffolded, but the provider-specific API adapter is intentionally not fabricated. Choose a provider (e.g. Kling through its official API or an authorized API platform), then implement its exact endpoint, authentication, payload, asynchronous job polling, and output URL handling in `app/api/generate/route.ts`.

Do not expose API keys in browser code. Never promise free unlimited generation: video APIs generally charge per generation or credit.
