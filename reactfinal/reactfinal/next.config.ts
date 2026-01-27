/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,  // Ignora erros TS no build Vercel
  },
  eslint: {
    ignoreDuringBuilds: true, // Ignora ESLint no build Vercel
  },
};

export default nextConfig;
