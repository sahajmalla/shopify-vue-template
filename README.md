# Vue + Vite Shopify Embedded App Frontend

A Vue 3 + Vite + TypeScript frontend for a Shopify embedded app. It is designed to work with a
separate backend that handles OAuth, token exchange, webhooks, and protected APIs.

## What this frontend covers

- Shopify Admin embedded UI powered by App Bridge and Polaris web components
- Vue Router navigation with `shopify:navigate` event integration
- Session-token-authenticated API calls to your backend
- Reusable layout and UI primitives
- Clean TypeScript service layer for API access

## Pages

- Home: shows `/api/me`
- Settings: loads/saves `/api/settings`
- Health Check: calls `/api/ping`

## Project layout

- `src/components/AppShell.vue`: shared app layout + navigation
- `src/components/PageSection.vue`: wrapper around `s-section`
- `src/components/AsyncState.vue`: loading/error wrapper
- `src/lib/api.ts`: backend-agnostic API client with session token auth
- `src/lib/shopify.ts`: App Bridge helpers + session token fetch
- `src/lib/navigation.ts`: `shopify:navigate` integration
- `src/pages/*`: Home, Settings, Health Check
- `src/types/*`: TypeScript types + custom element declarations

## App Bridge + Polaris setup

`index.html` includes the CDN script tags for App Bridge and Polaris web components and provides
the Shopify API key via a `<meta name="shopify-api-key">` tag.
No manual App Bridge initialization is required; the `shopify` global is provided by the script.

## Environment variables

Create a `.env` file (or set at build time):

```bash
VITE_SHOPIFY_API_KEY=your_app_client_id
VITE_API_BASE_URL=https://your-backend.example.com
```

Notes:

- `VITE_SHOPIFY_API_KEY` is injected into `index.html` via `%VITE_SHOPIFY_API_KEY%` and must be
  present at build time.
- `VITE_API_BASE_URL` is optional. If omitted, the app calls the current origin.

## How embedded auth requests work

1. Shopify Admin loads your app inside an iframe.
2. App Bridge exposes the `shopify` global.
3. The frontend requests a short-lived session token from App Bridge.
4. The token is attached as `Authorization: Bearer <token>` on each backend API call.
5. The backend validates the token and returns API data.

The template uses `shopify.idToken()` when available and falls back to `shopify.sessionToken.get()`
for compatibility.

## Using with any backend

Your backend should:

- Verify the session token on every `/api/*` request.
- Accept `Authorization: Bearer <token>`.
- Return JSON for the endpoints:
  - `GET /api/ping`
  - `GET /api/me`
  - `GET /api/settings`
  - `POST /api/settings`

## Deploying behind a separate backend origin

If your frontend is hosted on a different origin than the backend:

- Set `VITE_API_BASE_URL` to the backend origin.
- Enable CORS for the frontend origin and allow the `Authorization` header.
- Make sure the backend sends `Content-Security-Policy: frame-ancestors` that includes Shopify
  Admin domains so the app can be embedded.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
