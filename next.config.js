/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  async redirects() {
    return ['/methods', '/process'].map((source) => ({
      source,
      destination: '/services#process',
      permanent: true,
    }));
  },
};

module.exports = nextConfig;
