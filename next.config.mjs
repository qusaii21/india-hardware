/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
   output: 'export', // 👈 this replaces next export
  trailingSlash: true, // <-- add this
}


export default nextConfig
