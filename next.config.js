/** @type {import('next').NextConfig} */
const nextConfig = {
  // 严格模式：帮助识别潜在问题
  reactStrictMode: true,
  
  // 实验性功能配置
  experimental: {
    // 服务器操作（Server Actions）
    serverActions: {
      bodySizeLimit: '2mb',
    },
  },
  
  // 图片配置
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
