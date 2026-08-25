/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'interdata.vn',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.amd.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'amd.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'maychuviet.vn',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'support.interdata.vn',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
