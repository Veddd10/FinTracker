/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Remove invalid options
  webpack: (config) => {
    // Externalize Node.js modules that shouldn't be bundled
    config.externals = [...(config.externals || []), 'fs', 'path', 'os'];
    return config;
  },
};

export default nextConfig;
