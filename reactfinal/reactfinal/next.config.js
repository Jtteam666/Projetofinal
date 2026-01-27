/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbopack: {
      root: __dirname, // sets the root explicitly to this directory
    },
  },
};

module.exports = nextConfig;
