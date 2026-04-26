import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.optimization.splitChunks.cacheGroups.grapesjs = {
        test: /[\\/]node_modules[\\/]grapesjs/,
        name: 'grapesjs',
        priority: 10,
      }
    }
    return config
  },
}

export default nextConfig
