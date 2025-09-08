# Multiset WebXR SDK

This project is a sample WebXR application that demonstrates AR localization using the Multiset VPS API. It uses React, Three.js, and Vite, and supports AR sessions in compatible browsers.

## Features

- WebXR AR session with camera access
- Real-time localization using Multiset VPS API
- Visualization of pose results with 3D gizmo and axes
- Uses Three.js for rendering and model loading
- Tailwind CSS for styling

## Getting Started

### 1. Clone the repository

```sh
git clone <repo-url>
cd multiset-webxr-sdk
```

### 2. Install dependencies

```sh
npm install
```

### 3. Configure API Credentials

Edit [`src/config.ts`](src/config.ts) and set your `CLIENT_ID`, `CLIENT_SECRET`, and `CODE`:

```ts
export const CLIENT_ID = "YOUR_CLIENT_ID";
export const CLIENT_SECRET = "YOUR_CLIENT_SECRET";
export const CURRENT_MAP_TYPE = "map" || "map-set";
export const CODE = "MapCode/MapsetCode";
```

### 4. Start the development server

```sh
npm run dev -- --host
```

Open the printed URL in a browser that supports WebXR (e.g., Chrome for Android).

## Environment variables

To keep your Multiset API credentials out of the source code, they are now loaded from environment variables at build-time via Vite.

1. Copy the `env.example` file to `.env.local` (or simply `.env`).  That file **is already ignored** by Git via the `*.env` pattern in `.gitignore`.

```bash
cp env.example .env.local
```

2. Fill in your real values:

```
VITE_CLIENT_ID=<your-client-id>
VITE_CLIENT_SECRET=<your-client-secret>
VITE_CODE=<your-map-code>
```

3. Run the dev server / build again and Vite will replace `import.meta.env.VITE_*` references in the code.

**Important:** Never commit your real credentials.  Only the example file should live in version control.

## Project Structure

- [`src/`](src/)
  - [`App.tsx`](src/App.tsx): Main React component and AR logic
  - [`Utils.ts`](src/Utils.ts): Camera, image, and API utilities
  - [`config.ts`](src/config.ts): API configuration
  - [`interfaces.ts`](src/interfaces.ts): TypeScript interfaces
  - [`assets/`](src/assets/): Icons and images
- [`public/`](public/): Static files, Draco decoders, models, and video assets

## Scripts

- `npm run dev` — Start development server with Vite
- `npm run build` — Build for production
- `npm run preview` — Preview production build
- `npm run lint` — Lint the codebase

## Notes

- Requires HTTPS for WebXR camera access (Vite dev server is configured for HTTPS).
- The Draco decoder files are included in [`public/draco/`](public/draco/).
- Tested with Chrome on Android.
