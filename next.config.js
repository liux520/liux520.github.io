/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  swcMinify: true,
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
    // Static export has no runtime Image Optimization API.
    // Responsive variants are prepared locally with script/img_process.py.
    unoptimized: true,
  },
}

module.exports = nextConfig
