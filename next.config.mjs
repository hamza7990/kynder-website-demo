/** @type {import('next').NextConfig} */

// Static export for GitHub Pages. The whole site runs on the shipped seed data
// in src/data (no database, no server actions) — see src/lib/content.ts and the
// client-side admin demo store in src/lib/demo-store.tsx.
//
// On GitHub Pages a *project* site is served from `/<repo>/`, so the CI workflow
// sets NEXT_PUBLIC_BASE_PATH=/kynder-website. Locally it is empty, so `npm run
// dev` and a local `npx serve out` both work from the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const nextConfig = {
  output: 'export',
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  // GitHub Pages serves directories, so emit `/en/about/index.html` etc.
  trailingSlash: true,
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Demo build: the backend server code has been removed from this branch and
    // any residual type noise must not block the static export. `npm run
    // typecheck` still runs tsc for local development.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
