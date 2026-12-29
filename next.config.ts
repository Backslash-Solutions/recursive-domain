import type { NextConfig } from 'next';

// Every page is written out as plain files, so the site can be served from GitHub Pages.
const config: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: { root: __dirname },
};

export default config;
