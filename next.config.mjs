/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  // This ensures the React Compiler works during build
  experimental: {
    reactCompiler: true,
  },
};

export default nextConfig;