/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: { ignoreBuildErrors: true },
  eslint: { ignoreDuringBuilds: true },
  // Fix multiple lockfiles (backend/ + reactfinal/)
  outputFileTracingRoot: __dirname,  
};

export default nextConfig;
