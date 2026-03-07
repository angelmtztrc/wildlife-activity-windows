import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL('https://inaturalist-open-data.s3.amazonaws.com/photos/**'),
      new URL('https://static.inaturalist.org/photos/**')
    ]
  }
};

export default nextConfig;
