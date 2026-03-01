import { withPayload } from '@payloadcms/next/withPayload';
import type { NextConfig } from 'next';

// Derive allowed image hostname from NEXT_PUBLIC_SERVER_URL at build time.
// Falls back to localhost for local development.
const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000';
const serverHostname = (() => {
  try {
    return new URL(serverUrl).hostname;
  } catch {
    return 'localhost';
  }
})();

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Local dev
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '3000',
        pathname: '/api/media/**',
      },
      // Production: only allow images from the configured server hostname,
      // not from arbitrary third-party hosts.
      {
        protocol: 'https',
        hostname: serverHostname,
        pathname: '/api/media/**',
      },
    ],
  },
};

export default withPayload(nextConfig);
